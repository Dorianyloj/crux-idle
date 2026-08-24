'use client';

import { useEffect, useMemo, useState } from 'react';

type EquipmentKind =
  | 'reception'
  | 'beginner-wall'
  | 'boulder'
  | 'lockers'
  | 'bench'
  | 'vending'
  | 'warmup'
  | 'cafe'
  | 'first-aid';

type Equipment = {
  id: string;
  kind: EquipmentKind;
  name: string;
  x: number;
  y: number;
  level: number;
  income: number;
  satisfaction: number;
};

type ShopItem = {
  kind: EquipmentKind;
  name: string;
  price: number;
  footprint: string;
  category: 'Escalade' | 'Services' | 'Confort';
};

const TILE_WIDTH = 76;
const TILE_HEIGHT = 38;
const GRID_SIZE = 8;
const SAVE_KEY = 'crux-idle-save-v1';

const initialEquipment: Equipment[] = [
  { id: 'reception-1', kind: 'reception', name: 'Accueil', x: 2, y: 1, level: 1, income: 8, satisfaction: 76 },
  { id: 'wall-1', kind: 'beginner-wall', name: 'Mur débutant', x: 5, y: 1, level: 2, income: 14, satisfaction: 82 },
  { id: 'boulder-1', kind: 'boulder', name: 'Bloc compact', x: 5, y: 3, level: 1, income: 11, satisfaction: 79 },
  { id: 'lockers-1', kind: 'lockers', name: 'Casiers', x: 1, y: 4, level: 1, income: 2, satisfaction: 71 },
  { id: 'bench-1', kind: 'bench', name: 'Banc', x: 3, y: 5, level: 1, income: 0, satisfaction: 68 },
  { id: 'vending-1', kind: 'vending', name: 'Distributeur', x: 1, y: 6, level: 1, income: 4, satisfaction: 73 },
];

const shopItems: ShopItem[] = [
  { kind: 'beginner-wall', name: 'Mur débutant', price: 600, footprint: '2 × 1', category: 'Escalade' },
  { kind: 'boulder', name: 'Bloc compact', price: 950, footprint: '2 × 2', category: 'Escalade' },
  { kind: 'lockers', name: 'Casiers', price: 320, footprint: '1 × 1', category: 'Services' },
  { kind: 'bench', name: 'Banc', price: 180, footprint: '2 × 1', category: 'Confort' },
  { kind: 'vending', name: 'Distributeur', price: 420, footprint: '1 × 1', category: 'Services' },
  { kind: 'warmup', name: 'Échauffement', price: 520, footprint: '2 × 2', category: 'Confort' },
  { kind: 'cafe', name: 'Coin café', price: 1200, footprint: '2 × 2', category: 'Services' },
  { kind: 'first-aid', name: 'Premiers secours', price: 680, footprint: '1 × 1', category: 'Services' },
];

const baseIncome: Record<EquipmentKind, number> = {
  reception: 8,
  'beginner-wall': 9,
  boulder: 12,
  lockers: 2,
  bench: 0,
  vending: 4,
  warmup: 3,
  cafe: 18,
  'first-aid': 0,
};

type StoredGame = {
  money: number;
  equipment: Equipment[];
  visitorsCount: number;
  expanded: boolean;
  missionClaimed: boolean;
  lastSaved: number;
};

const visitors = [
  { x: 2.8, y: 2.2, color: 'sand' },
  { x: 4.2, y: 2.8, color: 'orange' },
  { x: 5.9, y: 4.2, color: 'green' },
  { x: 3.4, y: 4.8, color: 'sand' },
  { x: 1.8, y: 5.4, color: 'orange' },
];

function isoPosition(x: number, y: number) {
  return {
    left: (x - y) * (TILE_WIDTH / 2) + 438,
    top: (x + y) * (TILE_HEIGHT / 2) + 34,
  };
}

function EquipmentArt({ kind }: { kind: EquipmentKind }) {
  if (kind === 'beginner-wall' || kind === 'boulder') {
    return (
      <span className={`equipment-art climbing-wall ${kind}`} aria-hidden="true">
        <span className="hold hold-one" />
        <span className="hold hold-two" />
        <span className="hold hold-three" />
        <span className="hold hold-four" />
        <span className="crash-mat" />
      </span>
    );
  }

  if (kind === 'lockers') {
    return (
      <span className="equipment-art lockers" aria-hidden="true">
        <span /><span /><span /><span />
      </span>
    );
  }

  return <span className={`equipment-art ${kind}`} aria-hidden="true"><span className="object-top" /></span>;
}

function Resource({ label, value, tone }: { label: string; value: string; tone?: 'accent' }) {
  return (
    <div className={`resource ${tone === 'accent' ? 'resource-accent' : ''}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default function Home() {
  const [money, setMoney] = useState(4280);
  const [equipment, setEquipment] = useState(initialEquipment);
  const [visitorsCount, setVisitorsCount] = useState(18);
  const [speed, setSpeed] = useState<0 | 1 | 2>(1);
  const [expanded, setExpanded] = useState(false);
  const [missionClaimed, setMissionClaimed] = useState(false);
  const [selectedId, setSelectedId] = useState('wall-1');
  const [building, setBuilding] = useState<ShopItem | null>(null);
  const [movingId, setMovingId] = useState<string | null>(null);
  const [category, setCategory] = useState<'Tout' | ShopItem['category']>('Tout');
  const [message, setMessage] = useState('Sélectionne un équipement pour gérer ta salle.');
  const [offlineGain, setOfflineGain] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [zoom, setZoom] = useState(1);

  const selected = equipment.find((item) => item.id === selectedId) ?? equipment[0];
  const filteredShop = useMemo(
    () => shopItems.filter((item) => category === 'Tout' || item.category === category),
    [category],
  );
  const occupied = useMemo(() => new Set(equipment.map((item) => `${item.x}-${item.y}`)), [equipment]);
  const incomePerMinute = useMemo(
    () => equipment.reduce((total, item) => total + item.income * item.level, 0),
    [equipment],
  );
  const averageSatisfaction = useMemo(
    () => Math.round(equipment.reduce((total, item) => total + item.satisfaction, 0) / equipment.length),
    [equipment],
  );
  const reputation = Math.min(5, 1 + averageSatisfaction / 50 + equipment.length / 18);
  const gridSize = expanded ? 10 : GRID_SIZE;

  useEffect(() => {
    const rawSave = window.localStorage.getItem(SAVE_KEY);
    if (!rawSave) {
      setHydrated(true);
      return;
    }

    try {
      const saved = JSON.parse(rawSave) as StoredGame;
      const elapsedSeconds = Math.min(7200, Math.max(0, (Date.now() - saved.lastSaved) / 1000));
      const savedIncome = saved.equipment.reduce((total, item) => total + item.income * item.level, 0);
      const earnedOffline = Math.floor((savedIncome / 60) * elapsedSeconds);
      setMoney(saved.money + earnedOffline);
      setEquipment(saved.equipment);
      setVisitorsCount(saved.visitorsCount + Math.floor(elapsedSeconds / 45));
      setExpanded(saved.expanded);
      setMissionClaimed(saved.missionClaimed);
      setOfflineGain(earnedOffline);
      setMessage('Bon retour ! Ta salle a continué à fonctionner en ton absence.');
    } catch {
      window.localStorage.removeItem(SAVE_KEY);
      setMessage('La sauvegarde précédente était illisible. Une nouvelle partie a été chargée.');
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const save: StoredGame = { money, equipment, visitorsCount, expanded, missionClaimed, lastSaved: Date.now() };
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  }, [equipment, expanded, hydrated, missionClaimed, money, visitorsCount]);

  useEffect(() => {
    if (!hydrated || speed === 0) return;
    const timer = window.setInterval(() => {
      setMoney((current) => current + (incomePerMinute / 60) * speed);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [hydrated, incomePerMinute, speed]);

  useEffect(() => {
    if (!hydrated || speed === 0) return;
    const timer = window.setInterval(() => {
      setVisitorsCount((current) => current + speed);
    }, 12000);
    return () => window.clearInterval(timer);
  }, [hydrated, speed]);

  useEffect(() => {
    if (visitorsCount < 25 || missionClaimed) return;
    setMissionClaimed(true);
    setMoney((current) => current + 450);
    setMessage('Mission accomplie : 450 € ajoutés à la caisse !');
  }, [missionClaimed, visitorsCount]);

  function handleTileClick(x: number, y: number) {
    if (movingId) {
      if (occupied.has(`${x}-${y}`)) {
        setMessage('Cette case est déjà occupée.');
        return;
      }
      setEquipment((current) => current.map((item) => item.id === movingId ? { ...item, x, y } : item));
      setMovingId(null);
      setMessage(`${selected.name} déplacé.`);
      return;
    }

    if (!building) {
      setMessage('Choisis un équipement dans le catalogue avant de le placer.');
      return;
    }
    if (occupied.has(`${x}-${y}`)) {
      setMessage('Cette case est déjà occupée.');
      return;
    }
    if (money < building.price) {
      setMessage(`Il te manque ${building.price - money} € pour construire ${building.name}.`);
      return;
    }

    const newEquipment: Equipment = {
      id: `${building.kind}-${Date.now()}`,
      kind: building.kind,
      name: building.name,
      x,
      y,
      level: 1,
      income: baseIncome[building.kind],
      satisfaction: 70,
    };
    setEquipment((current) => [...current, newEquipment]);
    setMoney((current) => current - building.price);
    setSelectedId(newEquipment.id);
    setMessage(`${building.name} construit. La salle gagne en capacité !`);
    setBuilding(null);
  }

  function chooseBuilding(item: ShopItem) {
    if (building?.kind === item.kind) {
      setBuilding(null);
      setMessage('Construction annulée.');
      return;
    }
    setMovingId(null);
    setBuilding(item);
    setMessage(`Place ${item.name} sur une case libre de la salle.`);
  }

  function upgradeSelected() {
    const cost = 360 * selected.level;
    if (money < cost) {
      setMessage(`Il te manque ${Math.ceil(cost - money)} € pour cette amélioration.`);
      return;
    }
    setMoney((current) => current - cost);
    setEquipment((current) => current.map((item) => item.id === selected.id ? {
      ...item,
      level: item.level + 1,
      satisfaction: Math.min(100, item.satisfaction + 4),
    } : item));
    setMessage(`${selected.name} passe au niveau ${selected.level + 1}.`);
  }

  function unlockExtension() {
    if (money < 7500) {
      setMessage(`Il te manque ${Math.ceil(7500 - money)} € pour ouvrir l’ancien atelier.`);
      return;
    }
    setMoney((current) => current - 7500);
    setExpanded(true);
    setMessage('Ancien atelier ouvert : 36 nouvelles cases sont disponibles !');
  }

  return (
    <main className="game-shell">
      <header className="topbar">
        <div className="brand-block"><strong>CRUX</strong><span>Atelier des Cimes</span></div>
        <div className="resource-bar" aria-label="Ressources de la salle">
          <Resource label="Caisse" value={`${Math.floor(money).toLocaleString('fr-FR')} €`} tone="accent" />
          <Resource label="Réputation" value={`${reputation.toFixed(1).replace('.', ',')} / 5`} />
          <Resource label="Visiteurs" value={visitorsCount.toLocaleString('fr-FR')} />
          <Resource label="Niveau" value="03" />
        </div>
        <div className="time-control">
          <span>Lun. 09:42</span>
          <div className="speed-buttons" aria-label="Vitesse de simulation">
            <button type="button" className={speed === 0 ? 'active' : ''} onClick={() => setSpeed(0)} aria-label="Mettre le jeu en pause">Ⅱ</button>
            <button type="button" className={speed === 1 ? 'active' : ''} onClick={() => setSpeed(1)} aria-label="Vitesse normale">1×</button>
            <button type="button" className={speed === 2 ? 'active' : ''} onClick={() => setSpeed(2)} aria-label="Vitesse rapide">2×</button>
          </div>
        </div>
      </header>

      <section className="game-stage" aria-label="Salle d’escalade isométrique">
        <aside className="mission-panel panel">
          <div className="panel-kicker">Mission actuelle</div>
          <h1>{missionClaimed ? 'Pousser les murs' : 'Premiers habitués'}</h1>
          <p>{missionClaimed ? 'Économise pour ouvrir l’ancien atelier.' : 'Accueille 25 grimpeurs dans ta nouvelle salle.'}</p>
          <div className="progress-row">
            <span>{missionClaimed ? `${expanded ? 1 : 0} / 1` : `${Math.min(25, visitorsCount)} / 25`}</span>
            <strong>{missionClaimed ? 'Nouvel espace' : '+ 450 €'}</strong>
          </div>
          <div className="progress-track" aria-label={missionClaimed ? 'Progression de l’agrandissement' : `Progression : ${Math.min(25, visitorsCount)} sur 25`}>
            <span style={{ width: missionClaimed ? (expanded ? '100%' : '0%') : `${Math.min(100, visitorsCount * 4)}%` }} />
          </div>
        </aside>

        {offlineGain > 0 && (
          <section className="offline-report panel" aria-label="Rapport hors ligne">
            <div><span className="panel-kicker">Pendant ton absence</span><strong>+ {offlineGain.toLocaleString('fr-FR')} €</strong></div>
            <button type="button" onClick={() => setOfflineGain(0)}>Compris</button>
          </section>
        )}

        <div className="scene-toolbar" aria-label="Outils d’affichage">
          <button type="button">Grille</button><button type="button">Flux</button><button type="button">Confort</button>
        </div>

        <div className="iso-viewport">
          <div className="iso-board" aria-label={`Grille de construction ${gridSize} par ${gridSize}`} style={{ scale: zoom }}>
            {Array.from({ length: gridSize * gridSize }, (_, index) => {
              const x = index % gridSize;
              const y = Math.floor(index / gridSize);
              const position = isoPosition(x, y);
              const isOccupied = occupied.has(`${x}-${y}`);
              return (
                <button
                  key={`${x}-${y}`}
                  type="button"
                  className={`iso-tile ${building ? 'build-ready' : ''} ${isOccupied ? 'occupied' : ''}`}
                  style={{ left: position.left, top: position.top, zIndex: x + y }}
                  onClick={() => handleTileClick(x, y)}
                  aria-label={`Case ${x + 1}, ${y + 1}${isOccupied ? ', occupée' : ', libre'}`}
                />
              );
            })}

            <div className="back-wall wall-left" aria-hidden="true" /><div className="back-wall wall-right" aria-hidden="true" />

            {equipment.map((item) => {
              const position = isoPosition(item.x, item.y);
              return (
                <button
                  type="button"
                  key={item.id}
                  className={`placed-equipment ${selectedId === item.id ? 'selected' : ''}`}
                  style={{ left: position.left, top: position.top, zIndex: 100 + (item.x + item.y) * 3 }}
                  onClick={() => { setSelectedId(item.id); setBuilding(null); setMessage(`${item.name} sélectionné.`); }}
                  aria-label={`${item.name}, niveau ${item.level}`}
                >
                  <EquipmentArt kind={item.kind} /><span className="equipment-label">{item.name}</span>
                </button>
              );
            })}

            {visitors.map((visitor, index) => {
              const position = isoPosition(visitor.x, visitor.y);
              return (
                <span
                  key={`${visitor.x}-${visitor.y}`}
                  className={`visitor visitor-${visitor.color}`}
                  style={{ left: position.left, top: position.top, zIndex: 180 + index }}
                  aria-hidden="true"
                ><span /></span>
              );
            })}

            {!expanded && (
              <button type="button" className="locked-extension" onClick={unlockExtension} aria-label="Ancien atelier, extension verrouillée, coût 7 500 euros">
                <span className="extension-label">Prochain espace</span><strong>Ancien atelier</strong><span>7 500 €</span>
              </button>
            )}
          </div>
        </div>

        <aside className="details-panel panel">
          <div className="panel-kicker">Équipement sélectionné</div>
          <div className="details-heading">
            <div><h2>{selected.name}</h2><span>Niveau {selected.level}</span></div><span className="status-badge">Ouvert</span>
          </div>
          <div className="stat-grid">
            <div><span>Revenu</span><strong>{selected.income * selected.level} €/min</strong></div><div><span>Satisfaction</span><strong>{selected.satisfaction} %</strong></div>
            <div><span>Usure</span><strong>08 %</strong></div><div><span>File</span><strong>2 pers.</strong></div>
          </div>
          <div className="detail-note"><span>Conseil</span><p>Ajoute un banc à proximité pour accélérer la récupération.</p></div>
          <button type="button" className="primary-button" onClick={upgradeSelected}>Améliorer · {360 * selected.level} €</button>
          <button type="button" className="secondary-button" onClick={() => { setMovingId(selected.id); setBuilding(null); setMessage(`Choisis une nouvelle case pour ${selected.name}.`); }}>Déplacer</button>
        </aside>

        <div className="camera-controls" aria-label="Contrôles de caméra">
          <button type="button" onClick={() => setZoom((value) => Math.max(0.75, value - 0.1))} aria-label="Dézoomer">−</button>
          <button type="button" onClick={() => setZoom(1)} aria-label="Recentrer la caméra">◎</button>
          <button type="button" onClick={() => setZoom((value) => Math.min(1.2, value + 0.1))} aria-label="Zoomer">+</button>
        </div>
      </section>

      <section className="build-dock" aria-label="Catalogue de construction">
        <div className="dock-header">
          <div><span className="panel-kicker">Construction</span><strong>{building ? `Placement : ${building.name}` : 'Choisis un équipement'}</strong></div>
          <div className="category-tabs" role="group" aria-label="Catégories de construction">
            {(['Tout', 'Escalade', 'Services', 'Confort'] as const).map((tab) => (
              <button key={tab} type="button" className={category === tab ? 'active' : ''} onClick={() => setCategory(tab)}>{tab}</button>
            ))}
          </div>
        </div>
        <div className="shop-row">
          {filteredShop.map((item) => (
            <button key={item.kind} type="button" className={`shop-card ${building?.kind === item.kind ? 'active' : ''}`} onClick={() => chooseBuilding(item)}>
              <span className="shop-preview"><EquipmentArt kind={item.kind} /></span>
              <span className="shop-copy"><strong>{item.name}</strong><small>{item.footprint} cases</small></span>
              <span className="shop-price">{item.price} €</span>
            </button>
          ))}
        </div>
      </section>

      <div className="game-message" role="status" aria-live="polite">
        <span>{message}</span><strong>{incomePerMinute} €/min</strong>
      </div>
    </main>
  );
}
