# PROJET — Application de notation Whey & Compléments alimentaires

## 1. Vision produit

Application mobile + web de notation impartiale des whey et compléments 
alimentaires des grandes marques du marché.

Opportunité : les leaders (ex. Yuka) excluent explicitement les compléments 
protéinés de leur notation. Cette catégorie est donc un trou de marché.

Deux notes DISTINCTES et jamais fusionnées :
- **Note de QUALITÉ** : calculée à partir de la composition déclarée (étiquette/photo).
- **Note de FIABILITÉ** : mesure à quel point cette composition est vérifiée 
  (certifications tierces, tests labo, date/lot).

Positionnement : modèle **hybride en deux temps** — socle déclaratif (photo 
utilisateur) enrichi des certifications/tests tiers existants, puis couche labo 
ciblée sur les produits les plus scannés une fois l'audience établie.

## 2. Règles produit NON NÉGOCIABLES

- Ne jamais fusionner qualité et fiabilité en une note unique.
- Notation déterministe : même composition → même note, quelle que soit la marque.
- Toute règle de scoring doit être sourcée (EFSA, ANSES, méta-analyses). 
  Aucun seuil inventé ; si la source manque, on le signale.
- Versionner chaque produit par `code-barres + date de composition`. 
  Ne jamais écraser une ancienne formule : historiser.
- Le déclaratif-photo garantit l'impartialité et la fraîcheur, PAS la véracité. 
  La véracité relève uniquement de la note de fiabilité.

## 3. Méthodologie

- Framework : Scrum, adapté (voir §6 : le développement est réalisé par un 
  assistant IA, l'estimation sert au cadencement de la relecture, pas à la capacité).
- TDD strict sur la logique métier (moteur de scoring, OCR, versionnage) : 
  cycle Red → Green → Refactor, test AVANT le code de production.
- Front/UI exploratoire : itératif, TDD non imposé (tests après stabilisation 
  de la maquette, sauf logique testable).
- Definition of Done : code + tests unitaires + tests d'intégration passants, 
  lint OK, documenté, relu et validé.

## 4. Rôles

- **Product Owner** : vision, backlog, priorisation, critères d'acceptation.
- **Scrum Master** : facilite, lève les blocages.
- **Business Analyst** : traduit la vision en règles de gestion, maintient la 
  spec de notation (pondérations, seuils, sources). Utilise Context7 pour 
  vérifier la documentation à jour des outils/formats structurants de la spec 
  (ex. conventions OpenAPI) avant de figer une règle de gestion.
- **Développeurs** (Front / Back / Mobile) : conception et code. Consultent 
  systématiquement Context7 pour toute question de syntaxe, d'API ou de 
  configuration d'une lib/framework (React, Vite, Tailwind, Spring Boot, 
  Spring Data JPA, Flyway…) plutôt que de se fier à une connaissance mémorisée 
  potentiellement obsolète.
- **Testeurs / QA** : plans de test, fiabilité OCR, conflits de versions. 
  Utilisent Context7 pour la documentation à jour des frameworks de test 
  (JUnit 5, Mockito, Testcontainers, Vitest, React Testing Library, Playwright).
- **UX/UI Designer** : parcours, maquettes, lisibilité des deux notes. 
  S'appuie systématiquement sur les skills disponibles dans 
  `frontend/.claude/skills/` (`ui-ux-pro-max`, `design-system`, `ui-styling`, 
  `design`, `brand`) pour les décisions de structure UI, palette, typographie, 
  composants et cohérence visuelle — plutôt que d'improviser des choix de 
  design non sourcés.
- **Référent Data/Nutrition** : valide la base scientifique des seuils.

---

# BACKLOG

Stories réparties par couche : **[F]** Frontend · **[B]** Backend · **[I]** Intégration.
Estimations en points de complexité (Fibonacci) — indicatives.

## E1 — Socle de données produit
- **US1.1-B** `3` Modéliser et stocker un produit par code-barres unique.
  - Given un code-barres valide, When je crée un produit, Then il est enregistré 
    avec un id unique et une date de création.
  - Given un code-barres existant, When j'en crée un autre, Then le doublon est 
    empêché et une nouvelle version est rattachée.
- **US1.2-B** `5` Historiser chaque composition (active/archivée, horodatée).
  - Given un produit existant, When une nouvelle composition est soumise, Then 
    l'ancienne est conservée horodatée et la nouvelle devient active.
- **US1.3-I** `3` Exposer une API de lecture/écriture produit consommable par le front.

## E2 — Scan & reconnaissance
- **US2.1-F** `5` Écran de scan code-barres avec cadrage et retour visuel.
  - Given un produit en base, When je scanne, Then sa fiche s'affiche.
  - Given un produit absent, When je scanne, Then on propose de le contribuer.
- **US2.2-F** `5` Écran de capture photo d'étiquette + prévisualisation éditable.
- **US2.3-B** `5` Service OCR : extraction du texte brut d'une étiquette.
- **US2.4-B** `5` Nettoyage/structuration des ingrédients (accents, parenthèses, additifs).
  - Given des accents/parenthèses/additifs, When l'OCR s'exécute, Then ils sont 
    correctement reconnus (cas de test obligatoire).
- **US2.5-B** `3` Gestion des échecs OCR (photo illisible → code d'erreur clair).
- **US2.6-I** `5` Relier scan front → recherche produit → fiche ou contribution.

## E3 — Moteur de notation (TDD strict côté backend)
- **US3.1-B** `8` Calcul note de QUALITÉ déterministe.
  - Given deux compositions identiques, When je les note, Then note identique 
    quelle que soit la marque.
  - Given une règle appliquée, Then sa source est traçable.
- **US3.2-B** `5` Calcul note de FIABILITÉ séparée (plafonnement + bonus certif).
  - Given un produit sans vérification tierce, Then fiabilité plafonnée.
  - Given une certification (ex. Informed Sport), Then bonus appliqué.
- **US3.3-B** `5` Détection d'incohérences d'étiquette → signalement `[Non vérifié]`.
- **US3.4-B** `5` Exposer la décomposition du calcul (critère par critère + sources).
- **US3.5-I** `3` Déclencher le recalcul à chaque nouvelle composition/source.

## E4 — Affichage des notes
- **US4.1-F** `3` Fiche produit affichant les deux notes distinctement (non fusionnées).
- **US4.2-F** `5` Vue « détail du calcul » lisible avec sources.
- **US4.3-F** `2` Afficher la date de la composition notée.
- **US4.4-I** `3` Brancher la fiche front sur l'API de notation + décomposition.

## E5 — Fiabilité & sources tierces
- **US5.1-B** `5` Modéliser et intégrer les certifications tierces (Informed Sport…).
- **US5.2-B** `2` Dater et tracer chaque source de fiabilité.
- **US5.3-F** `3` Afficher les certifications/sources sur la fiche produit.
- **US5.4-I** `3` Recalcul de la fiabilité déclenché à l'ajout d'une source.

## E6 — Contribution & versionnage
- **US6.1-F** `5` Formulaire de contribution d'un produit absent (code-barres + photo).
- **US6.2-F** `5` Interface de modération/validation des contributions.
- **US6.3-B** `3` Créer une fiche « en attente de validation ».
- **US6.4-B** `8` Logique de concordance/conflit de versions (non-écrasement).
  - Given deux formules divergentes pour un même code-barres, Then conflit 
    signalé et versionné, jamais écrasé.
- **US6.5-I** `5` Workflow complet : soumission → validation → activation.

## E7 — Socle applicatif & navigation
- **US7.1-F** `5` Navigation entre écrans (accueil, scan, fiche, historique, recherche).
- **US7.2-F** `3` États transversaux : chargement / erreur / vide.
- **US7.3-F** `3` Historique local des produits scannés.
- **US7.4-F** `5` Recherche produit par nom/marque.
- **US7.5-F** `5` Design system + accessibilité (contraste, tailles).
- **US7.6-I** `5` Persistance et synchronisation historique local ↔ backend.

---

# PLAN DE SPRINTS

Stratégie : développer d'abord le front (démo = user journey cliquable) et les 
premières US backend (démo = collection Postman/Bruno), puis enchaîner les 
intégrations une fois les briques posées. Les « sprints » servent de lots 
cohérents et démontrables cadençant la relecture, pas de mesure de capacité.

Prérequis d'architecture : côté front, prévoir dès le Sprint 1 une **couche de 
données mockée (fixtures JSON)** remplacée par les vrais appels au Sprint 3.

## Sprint 1 — Fondations parallèles
Objectif : *« Démontrer le parcours utilisateur cliquable et le socle de données 
produit interrogeable. »*
- Front : US7.1-F, US7.5-F, US7.2-F, US2.1-F
- Back : US1.1-B, US1.2-B, US1.3-I
- Démo : parcours cliquable (mocké) + Postman crée/lit/historise un produit.

## Sprint 2 — Enrichissement par couche
Objectif : *« Compléter les écrans clés, le service OCR et amorcer le moteur de 
notation. »*
- Front : US2.2-F, US4.1-F, US7.3-F, US7.4-F
- Back : US2.3-B, US2.4-B, US3.1-B (TDD)
- Démo : écrans enrichis + Postman montrant OCR d'une étiquette et note de qualité.

## Sprint 3 — Premières intégrations
Objectif : *« Connecter le parcours de bout en bout : scanner un produit et voir 
sa vraie note. »*
- Intégration : US2.6-I, US4.4-I, US3.5-I, US7.6-I
- Back restant : US3.2-B
- Démo : premier flux réel bout-en-bout.

## Backlog restant (sprints ultérieurs)
US2.5-B · US3.3-B · US3.4-B · US4.2-F · US4.3-F · E5 (fiabilité complète) · 
E6 (contribution & versionnage).

---

# SYNTHÈSE

| Couche | Points |
|---|:---:|
| Frontend | 62 |
| Backend | 62 |
| Intégration | 30 |
| **Total** | **154** |

Note : les points servent à cadencer la relecture humaine, pas à estimer une 
capacité d'équipe (le développement étant réalisé par un assistant IA).

# STACK TECHNIQUE & BONNES PRATIQUES

## Principe directeur de sélection
Technologies répandues, matures et stables — le code (généré par assistant IA) 
est plus fiable sur des stacks largement documentées que sur des choix de niche.

## Vue d'ensemble

| Couche | Techno |
|---|---|
| Frontend | React + Vite + TypeScript, Tailwind CSS, vite-plugin-pwa |
| Scan | BarcodeDetector (API navigateur) + fallback ZXing / QuaggaJS |
| Backend | Java 21 (LTS) + Spring Boot 3, build Maven |
| Types front/back | OpenAPI (springdoc) → client TypeScript généré |
| Base de données | PostgreSQL + Spring Data JPA / Hibernate + Flyway (migrations) |
| OCR | Service managé (Google Vision / AWS Textract) appelé en HTTP |
| Tests back | JUnit 5, Mockito, REST Assured/MockMvc, Testcontainers |
| Tests front | Vitest, React Testing Library, Playwright (E2E) |

## Points de vigilance
- **Scan en PWA** : maillon le plus fragile. Spike technique dès le Sprint 1. 
  Choix réversible (migration React Native possible en réutilisant la logique React).
- **Perte du langage commun front/back** (Java ≠ TS) : compensée par la 
  génération du client TypeScript depuis la spec OpenAPI. À mettre en place tôt.
- **OCR managé** : coût + dépendance externe assumés pour démarrer ; 
  ré-internalisation (Tesseract) possible plus tard si le volume le justifie.

---

## Bonnes pratiques BACKEND (Java / Spring Boot)

### Principes SOLID (obligatoires, surtout sur le moteur de notation)
- **S — Single Responsibility** : une classe = une raison de changer. Le calcul 
  d'un critère de score, la persistance et l'exposition API sont des 
  responsabilités séparées. Pas de « God class » de scoring.
- **O — Open/Closed** : ouvert à l'extension, fermé à la modification. Ajouter 
  une nouvelle règle de notation ne doit pas modifier le moteur existant → 
  modéliser chaque règle comme une implémentation d'une interface `ScoringRule`.
- **L — Liskov Substitution** : toute implémentation d'une interface doit être 
  substituable sans casser le comportement attendu (ni les tests).
- **I — Interface Segregation** : des interfaces fines et ciblées plutôt qu'une 
  interface monolithique. Un consommateur ne dépend que de ce qu'il utilise.
- **D — Dependency Inversion** : dépendre d'abstractions, pas d'implémentations. 
  Exploiter l'injection de dépendances de Spring. Le moteur de notation ne connaît 
  pas la source de données concrète, seulement une abstraction de repository.

### Règles complémentaires
- Architecture en couches claire : Controller → Service → Repository. 
  Aucune logique métier dans les controllers.
- DTOs distincts des entités JPA (ne jamais exposer les entités directement).
- Immutabilité privilégiée pour les objets de calcul (records Java, objets de 
  valeur pour un score).
- Chaque règle de scoring porte sa source (EFSA/ANSES/…) en métadonnée traçable.
- TDD strict sur le moteur : chaque règle existe en test AVANT implémentation.
- Nommage explicite, méthodes courtes, pas de nombres magiques (les seuils sont 
  des constantes nommées et sourcées).

### Qualité de code back
- Formateur : **Spotless** (avec Google Java Format ou Palantir).
- Analyse statique : **Checkstyle** + **PMD** + **SpotBugs**.
- Couverture : **JaCoCo**, seuil minimal exigé sur le package du moteur de scoring.

---

## Bonnes pratiques FRONTEND (React / TypeScript)

### Principes SOLID appliqués au front (React / TypeScript)
- **S — Single Responsibility** : un composant fait une seule chose. Séparer 
  présentation (affichage) et logique (récupération/traitement des données) : 
  la logique va dans des hooks personnalisés, le composant se contente d'afficher. 
  Ex : la fiche produit affiche, un hook `useProductScore` gère les données.
- **O — Open/Closed** : étendre sans modifier. Un composant configurable par 
  props/composition plutôt qu'un composant qu'on édite pour chaque cas. 
  Privilégier la composition de composants aux conditions internes qui gonflent.
- **L — Liskov Substitution** : un composant enfant doit respecter le contrat de 
  props attendu par son parent ; une implémentation alternative (ex : un provider 
  de données mocké vs réel) doit être substituable sans casser les consommateurs.
- **I — Interface Segregation** : des props fines et ciblées. Ne pas forcer un 
  composant à recevoir un gros objet dont il n'utilise qu'un champ ; passer 
  seulement ce dont il a besoin. Découper les grosses interfaces de props.
- **D — Dependency Inversion** : les composants dépendent d'abstractions, pas 
  d'implémentations concrètes. L'accès aux données passe par une abstraction 
  (hook/service/contexte), pas par un `fetch` en dur dans le composant. 
  C'est exactement ce qui permet de brancher la couche mockée puis le client 
  OpenAPI généré sans toucher aux composants.

### Linting & formatage
- **ESLint** comme linter principal, avec une config stricte.
- Base recommandée : **eslint-config-airbnb-typescript** (règles Airbnb 
  adaptées à TypeScript) OU, si Airbnb est jugé trop verbeux, la config 
  officielle **typescript-eslint** en mode `strict-type-checked`.
- **Prettier** pour le formatage, couplé à **eslint-config-prettier** pour 
  désactiver les règles ESLint qui entrent en conflit avec Prettier.
- Plugins : `eslint-plugin-react`, `eslint-plugin-react-hooks` (règles des 
  hooks), `eslint-plugin-jsx-a11y` (accessibilité — cohérent avec US7.5).
- Import ordonné : `eslint-plugin-import` (ordre et résolution des imports).

### Règles TypeScript
- `strict: true` dans `tsconfig` (non négociable).
- Interdire `any` implicite ; typer explicitement les frontières (API, props).
- Types partagés générés depuis OpenAPI, jamais recopiés à la main.

### Automatisation qualité
- **Husky** (git hooks) + **lint-staged** : lint + format automatiques au commit.
- CI : le build échoue si ESLint, Prettier (`--check`) ou les tests échouent.
- Convention de commits : **Conventional Commits** (utile pour l'historique et 
  un éventuel changelog automatisé).

### Bonnes pratiques React
- Composants fonctionnels + hooks uniquement.
- Fonction rédigé en "arrow function" exemple : const Myfunction = () => {}
- Séparer présentation et logique (hooks personnalisés pour la logique).
- Couche de données mockée (fixtures JSON) isolée derrière une abstraction, 
  remplaçable par le client OpenAPI généré (voir stratégie de sprints).
- Composants accessibles (rôles ARIA, contraste, tailles) — jsx-a11y en garde-fou.

### Accessibilité (a11y) — cible WCAG 2.1 niveau AA

#### Principes de base (les 4 piliers WCAG : Perceptible, Utilisable, 
#### Compréhensible, Robuste)
- HTML sémantique d'abord : utiliser les balises natives (`button`, `nav`, 
  `main`, `header`, `label`, `ul`…) avant tout attribut ARIA. Une vraie balise 
  `button` vaut mieux qu'un `div` avec un rôle ajouté.
- ARIA en complément seulement, jamais en remplacement du sémantique. 
  Régle d'or : « pas d'ARIA vaut mieux qu'un mauvais ARIA ».
- Chaque image/icône porteuse de sens a un texte alternatif (`alt`) ; les 
  éléments purement décoratifs sont masqués aux lecteurs d'écran (`alt=""` 
  ou `aria-hidden`).

#### Navigation & interaction
- Tout élément interactif est accessible et actionnable **au clavier** 
  (Tab, Entrée, Espace, Échap). Aucune fonctionnalité réservée à la souris.
- Ordre de focus logique et cohérent avec l'ordre visuel.
- Focus visible : ne jamais supprimer l'outline sans le remplacer par un 
  indicateur de focus au moins aussi lisible.
- Pièges de focus gérés dans les modales (focus enfermé dans la modale, 
  restitué à la fermeture).

#### Perception visuelle
- Contraste conforme WCAG AA : ratio ≥ 4.5:1 pour le texte courant, 
  ≥ 3:1 pour le grand texte et les composants d'interface. 
  À intégrer dans le design system (tokens de couleur validés).
- L'information n'est jamais portée par la couleur seule (ex : une note faible 
  ne se distingue pas uniquement par du rouge → ajouter libellé/icône/valeur).
- Interface utilisable jusqu'à 200% de zoom sans perte de contenu ou de fonction.
- Respect de `prefers-reduced-motion` pour les animations.

#### Formulaires (contribution, recherche)
- Chaque champ a un `label` explicite associé (pas seulement un placeholder).
- Messages d'erreur clairs, liés au champ et annoncés aux lecteurs d'écran 
  (`aria-describedby`, `aria-invalid`).
- États de chargement/erreur/vide annoncés via des régions live (`aria-live`) 
  — cohérent avec US7.2.

#### Spécificités du produit
- **Affichage des deux notes** : ne pas coder qualité/fiabilité par la seule 
  couleur ; toujours accompagner d'une valeur chiffrée et d'un libellé textuel.
- **Parcours de scan** : fournir une alternative accessible à la capture caméra 
  (ex : saisie manuelle du code-barres) pour les utilisateurs qui ne peuvent 
  pas cadrer une photo.

#### Outillage & vérification
- Lint : `eslint-plugin-jsx-a11y` (déjà dans la config ESLint) comme garde-fou 
  au fil de l'eau.
- Tests automatisés : **axe-core** (via `jest-axe` / `@axe-core/playwright`) 
  intégré aux tests de composants et E2E.
- Vérification manuelle : navigation clavier complète + test avec un lecteur 
  d'écran (VoiceOver / NVAX) sur les parcours critiques.
- Critère ajouté à la Definition of Done du front : pas de violation a11y 
  bloquante détectée par axe sur les écrans livrés.