# Plan de jeu — projet de salle d’escalade idle

> **Direction validée :** jeu idle de construction en 2D isométrique, avec placement libre sur une grille et rendu semi-réaliste épuré.

## 1. Concept général

**Nom de travail recommandé : CRUX Idle**  
Autres pistes : **Bloc & Co**, **La Fabrique**, **Vertical**, **Prise**.

Le joueur reprend un petit local presque vide et le transforme progressivement en salle d’escalade complète. Le cœur du jeu mélange :

- placement libre sur une grille ;
- optimisation des déplacements et des voisinages ;
- économie idle en temps réel et hors ligne ;
- amélioration des murs, des services et du personnel ;
- ouverture de nouvelles pièces, d’étages et, à très long terme, de nouvelles salles.

L’objectif n’est pas seulement de faire monter un chiffre. Le joueur doit construire une salle agréable, sûre, rentable et adaptée à plusieurs types de grimpeurs.

## 2. Boucle de jeu principale

1. **Observer** les clients, les files d’attente, les zones saturées et les besoins.
2. **Encaisser** les entrées, abonnements et ventes annexes.
3. **Construire et placer** de nouveaux équipements sur la grille.
4. **Améliorer** les équipements, le personnel et les services.
5. **Ouvrir** une extension du bâtiment.
6. **Débloquer** de nouveaux publics, événements et technologies.
7. **Recommencer à une autre échelle** avec une nouvelle saison ou une nouvelle salle.

Une session courte doit permettre de collecter, régler deux ou trois problèmes et lancer une amélioration. Une session plus longue permet de réorganiser la salle, préparer un événement ou optimiser une extension complète.

## 3. Début de partie

Le joueur démarre avec :

- une petite pièce d’environ 8 × 8 cases ;
- une entrée fixe ;
- un comptoir d’accueil basique ;
- un mur débutant ;
- un banc et quelques casiers ;
- un budget limité ;
- un seul employé polyvalent.

Les premières missions servent de tutoriel naturel : accueillir 10 visiteurs, placer un second mur, éviter une file d’attente, atteindre une satisfaction moyenne, puis acheter la première extension.

## 4. Construction et placement

### Vue recommandée

La direction retenue est une **vue 2D isométrique dans l’esprit de Forge of Empires**. La caméra reste en diagonale au-dessus de la salle, la grille utilise des cases en losange et les objets sont dessinés avec une fausse profondeur. Le rendu conserve donc le charme d’un jeu de construction tout en restant beaucoup plus léger qu’une vraie 3D.

La salle est présentée comme un bâtiment ouvert : le toit est invisible et les murs situés devant la caméra deviennent transparents lorsque le joueur sélectionne ou déplace un élément derrière eux.

### Navigation et lisibilité isométrique

- déplacement de la caméra par glisser-déposer ;
- zoom progressif avec la molette ou deux doigts ;
- surbrillance des cases disponibles pendant la construction ;
- empreinte verte si le placement est valide, rouge s’il est bloqué ;
- transparence automatique des murs et grands objets qui cachent la sélection ;
- affichage temporaire des allées et chemins empruntés par les visiteurs ;
- mode construction qui réduit les détails inutiles et affiche clairement la grille ;
- rotations limitées aux équipements pour lesquels elles changent réellement le placement ;
- ombres simples et cohérentes, sans éclairage 3D complexe.

Les pièces peuvent avoir différentes hauteurs de plafond. Les grands murs d’escalade dépassent visuellement au-dessus des services bas, ce qui permet de reconnaître immédiatement les différentes zones de la salle.

### Types de zones

- blocs débutants, intermédiaires et experts ;
- mur de voie avec assurage ;
- zone enfants ;
- pan d’entraînement et campus board ;
- zone d’échauffement ;
- accueil et location de chaussons ;
- vestiaires, casiers, douches et toilettes ;
- espace repos ;
- café, distributeur et boutique ;
- atelier des ouvreurs ;
- stockage, entretien et premiers secours ;
- bureaux et espace du personnel.

### Règles spatiales

Chaque objet occupe une ou plusieurs cases. Certains nécessitent un mur, une prise électrique ou un accès direct à une allée. Les visiteurs doivent pouvoir circuler entre l’entrée, l’accueil, les vestiaires, les murs et la sortie.

### Bonus de voisinage

- échauffement proche d’un mur : meilleure sécurité et meilleure performance ;
- banc proche d’une zone d’escalade : récupération plus rapide ;
- café proche d’un espace repos : panier moyen plus élevé ;
- location proche de l’accueil : file d’attente réduite ;
- atelier proche du stockage : renouvellement des voies plus rapide ;
- zone enfants trop proche d’une zone experte : satisfaction réduite ;
- toilettes trop éloignées : les visiteurs partent plus tôt ;
- zones très fréquentées trop étroites : embouteillages.

Le placement reste modifiable. Déplacer un objet est gratuit au début, puis nécessite de fermer temporairement la zone lorsque la salle grandit.

## 5. Économie idle

### Revenus

- entrées à l’unité ;
- abonnements ;
- location de chaussons et de matériel ;
- café et distributeurs ;
- boutique ;
- cours particuliers et collectifs ;
- anniversaires et groupes scolaires ;
- compétitions et événements ;
- partenariats avec des clubs ou entreprises.

### Dépenses

- loyer ;
- salaires ;
- énergie ;
- entretien et nettoyage ;
- remplacement des prises et tapis ;
- renouvellement des voies ;
- assurance ;
- communication et événements.

### Progression hors ligne

La salle continue de fonctionner lorsque le joueur est absent. La durée de calcul hors ligne commence à deux heures, puis peut progresser jusqu’à 24 ou 48 heures grâce au personnel, à l’automatisation et à la recherche.

Le rapport de retour affiche clairement : visiteurs accueillis, revenus, dépenses, incidents, équipements usés et opportunités apparues. Le joueur peut collecter immédiatement ou regarder un court résumé détaillé pour obtenir un petit bonus, sans publicité obligatoire.

## 6. Visiteurs

Chaque visiteur appartient à un profil avec ses propres attentes :

- curieux débutant ;
- étudiant au petit budget ;
- abonné régulier ;
- famille ;
- enfant en cours ;
- grimpeur confirmé ;
- compétiteur ;
- touriste ;
- groupe scolaire ;
- comité d’entreprise ;
- influenceur ;
- grimpeur sensible à l’accessibilité.

Leur parcours est visible : entrée, inscription, équipement, échauffement, escalade, repos, achat éventuel, départ. Une bulle simple indique leur besoin principal. Les profils ne sont débloqués que si la salle possède les équipements adaptés.

## 7. Murs, voies et ouverture

Un mur n’est pas seulement une machine à revenus. Il accueille plusieurs voies de couleurs et de difficultés différentes.

- Les voies deviennent moins attractives avec le temps.
- Les prises s’usent et doivent être nettoyées.
- Un ouvreur peut renouveler une voie.
- La diversité des difficultés influence la réputation.
- Les grimpeurs experts recherchent de la nouveauté.
- Une mauvaise ouverture augmente la fatigue et le risque d’incident.

Le joueur peut choisir une stratégie d’ouverture : accessible, technique, physique, ludique ou compétition. Plus tard, il peut créer une équipe d’ouvreurs avec des spécialités.

## 8. Personnel

### Métiers

- accueil ;
- moniteur ;
- ouvreur ;
- agent d’entretien ;
- barista ou vendeur ;
- responsable sécurité ;
- manager ;
- community manager.

Chaque employé possède un niveau, un salaire, une énergie et un ou deux traits : rapide, pédagogue, méticuleux, créatif, populaire, maladroit ou exigeant. Le joueur organise les horaires et choisit les formations.

À long terme, les managers automatisent certaines décisions : relancer le nettoyage, renouveler les consommables, affecter un employé à une file trop longue ou lancer une promotion lorsque la fréquentation baisse.

## 9. Satisfaction et réputation

La satisfaction se compose de plusieurs critères visibles :

- attente ;
- variété des voies ;
- propreté ;
- sécurité ;
- prix ;
- confort ;
- ambiance ;
- accessibilité.

La réputation débloque de nouveaux profils de visiteurs, du personnel plus compétent, des partenariats et de nouveaux bâtiments. Une bonne rentabilité ne suffit donc pas : une salle mal entretenue peut gagner de l’argent à court terme mais perdre ses abonnés.

## 10. Progression longue durée

### Extensions du premier bâtiment

1. local initial ;
2. pièce voisine ;
3. ancien entrepôt ;
4. mezzanine ;
5. étage supérieur ;
6. cour extérieure ;
7. extension compétition.

Chaque espace possède une contrainte : plafond bas, piliers, manque de lumière, mauvaise isolation, accès étroit ou loyer élevé.

### Recherche

Quatre branches :

- **Construction** : murs avancés, mezzanines, meilleure isolation, extensions moins chères ;
- **Exploitation** : automatisation, files rapides, entretien préventif, gains hors ligne ;
- **Sport** : nouvelles disciplines, formation, ouverture et compétitions ;
- **Communauté** : abonnements, événements, fidélité, école d’escalade et partenariats.

### Saisons

Une saison dure plusieurs semaines de jeu. Elle apporte une tendance, des objectifs et une météo qui influence la fréquentation. Exemples : rentrée étudiante, hiver très fréquenté, été calme, championnat régional, hausse du prix de l’énergie.

### Prestige doux

Lorsque la première salle atteint un haut niveau, le joueur peut ouvrir une nouvelle implantation. Il ne perd pas sa salle précédente : elle devient semi-automatique et produit des points de réseau. Ces points offrent des bonus permanents et débloquent de nouveaux types de bâtiments.

Cette formule donne la profondeur d’un système de prestige idle sans effacer le travail de placement du joueur.

## 11. Événements et décisions

- une école demande un créneau hebdomadaire ;
- un grimpeur connu veut organiser une démonstration ;
- une panne impose de fermer une zone ;
- un employé demande une formation ou une augmentation ;
- une voie devient très populaire ;
- une inspection de sécurité est annoncée ;
- un concurrent ouvre dans le quartier ;
- une marque propose un partenariat ;
- une vague de chaleur modifie la fréquentation ;
- des habitués demandent une nouvelle difficulté.

Les choix doivent avoir des conséquences lisibles, jamais purement aléatoires.

## 12. Objectifs et contenu de fin de jeu

- défis quotidiens simples ;
- contrats hebdomadaires ;
- objectifs de saison ;
- collections de prises et de thèmes visuels ;
- records de fréquentation ;
- compétitions régionales puis nationales ;
- classement local facultatif ;
- succès de construction ;
- scénarios spéciaux avec contraintes ;
- réseau de plusieurs salles aux profils différents.

Exemples de scénarios : salle familiale, entrepôt industriel, salle premium en centre-ville, bâtiment historique étroit, complexe sportif municipal.

## 13. Interface et direction artistique

Style minimaliste et chaleureux :

- fond pierre ou ivoire ;
- texte anthracite ;
- orange “prise d’escalade” comme accent principal ;
- couleurs de voies utilisées uniquement comme information ;
- plans, cases et objets dessinés avec formes simples ;
- pictogrammes fins ;
- chiffres très lisibles ;
- animations courtes uniquement pour les déplacements et la collecte.

### Écran principal

- barre supérieure : argent, réputation, visiteurs et heure ;
- grande grille centrale : la salle ;
- panneau inférieur : catalogue de construction ;
- panneau latéral contextuel : objet ou visiteur sélectionné ;
- accès secondaire : personnel, recherche, objectifs, statistiques et paramètres.

## 14. Équilibrage recommandé

- Les premières améliorations prennent quelques secondes ou minutes.
- Après une heure, certaines constructions demandent 10 à 30 minutes.
- Après plusieurs jours, les grands travaux prennent quelques heures.
- Aucune action essentielle ne doit exiger de revenir à une heure exacte.
- Le joueur doit toujours avoir au moins un petit objectif accessible.
- Les multiplicateurs restent modérés pour que le placement et la satisfaction gardent leur importance.
- Aucun système obligatoire de publicité, énergie artificielle ou coffre aléatoire.

## 15. Contenu du premier prototype jouable

### Version 0.1 — boucle essentielle

- grille de construction ;
- déplacement et rotation des objets ;
- huit équipements ;
- quatre profils de visiteurs ;
- circulation simple ;
- revenus, dépenses et satisfaction ;
- trois extensions ;
- sauvegarde automatique locale ;
- progression hors ligne ;
- missions de départ.

### Version 0.2 — profondeur

- personnel ;
- usure, nettoyage et renouvellement des voies ;
- arbre de recherche ;
- événements ;
- abonnements ;
- statistiques détaillées.

### Version 0.3 — durée de vie

- saisons ;
- contrats ;
- compétitions ;
- second bâtiment ;
- réseau de salles ;
- prestige doux.

## 16. Choix à valider avant la construction

1. **Nom** : CRUX Idle, Bloc & Co, La Fabrique, Vertical ou autre.
2. **Vue validée** : 2D isométrique façon Forge of Empires.
3. **Niveau de détail visuel** : très minimaliste, semi-détaillé recommandé, ou plus cartoon.
4. **Ton** : gestion réaliste recommandée, plus détendue/cartoon, ou plus industrielle.
5. **Rythme** : idle souple recommandé, très lent, ou plus actif.
6. **Support initial** : ordinateur et mobile responsive, ou mobile-first.

## 17. Recommandation de départ

Pour garder le projet réalisable et déjà amusant, le meilleur noyau est : **vue 2D isométrique + grille en losange + placement libre + visiteurs visibles + synergies de voisinage + revenus hors ligne + extensions contiguës**.

Le premier prototype doit faire ressentir trois plaisirs en moins de dix minutes : transformer un local vide, voir les premiers grimpeurs utiliser la salle et économiser pour casser le mur vers la pièce suivante.
