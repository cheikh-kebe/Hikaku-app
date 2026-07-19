# Hikaku — Frontend

Application web (React + Vite + TypeScript) de notation Qualité/Fiabilité des
whey et compléments alimentaires. Voir la vision produit et les règles
non négociables dans [../CLAUDE.MD](../CLAUDE.MD).

## Stack

- React 19 + TypeScript, build via Vite
- Tailwind CSS
- PWA via `vite-plugin-pwa`
- Scan code-barres : `BarcodeDetector` (API navigateur) + fallback à définir
- Types générés depuis la spec OpenAPI exposée par le backend (à brancher au Sprint 3)

## Prérequis

- Node.js ≥ 20

## Installation

```bash
npm install
```

## Scripts disponibles

| Commande               | Description                                          |
| ---------------------- | ---------------------------------------------------- |
| `npm start`            | Lance le serveur de dev Vite (http://localhost:5173) |
| `npm run build`        | Type-check (`tsc -b`) puis build de production       |
| `npm run preview`      | Sert le build de production en local                 |
| `npm run lint`         | Lint ESLint (`--max-warnings 0`)                     |
| `npm run format`       | Formate le code avec Prettier                        |
| `npm run format:check` | Vérifie le formatage sans modifier                   |
| `npm test`             | Tests unitaires/composants (Vitest)                  |
| `npm run test:watch`   | Tests en mode watch                                  |
| `npm run test:e2e`     | Tests end-to-end (Playwright)                        |

## Qualité de code

- **ESLint** (config Airbnb + TypeScript + `jsx-a11y` + `react-hooks`) comme
  linter principal.
- **Prettier** pour le formatage, couplé à `eslint-config-prettier`.
- **Husky** + **lint-staged** exécutent lint/format automatiquement au commit.
- `strict: true` en TypeScript, pas de `any` implicite.

## Accessibilité

Cible WCAG 2.1 niveau AA (voir le détail dans [../CLAUDE.MD](../CLAUDE.MD)) :
HTML sémantique, navigation clavier complète, contraste ≥ 4.5:1, jamais
d'information portée par la seule couleur (notamment sur l'affichage des
deux notes Qualité/Fiabilité).

## Architecture

- Composants fonctionnels + hooks uniquement, arrow functions.
- Logique séparée de la présentation via des hooks personnalisés
  (ex. `useProductScore`).
- Couche de données mockée (fixtures JSON) isolée derrière une abstraction,
  remplacée par le client TypeScript généré depuis OpenAPI à l'intégration
  (Sprint 3).

## Skills de design (`.claude/skills/`)

Le rôle UX/UI Designer s'appuie sur les skills locaux `ui-ux-pro-max`,
`design-system`, `ui-styling`, `design` et `brand` pour les décisions de
structure UI, palette, typographie et cohérence visuelle.
