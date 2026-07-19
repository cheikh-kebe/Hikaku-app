# Hikaku — Whey & Compléments alimentaires

Application mobile + web de notation impartiale des whey et compléments
alimentaires des grandes marques du marché.

Deux notes **distinctes et jamais fusionnées** :

- **Qualité** : calculée à partir de la composition déclarée (étiquette/photo).
- **Fiabilité** : mesure à quel point cette composition est vérifiée
  (certifications tierces, tests labo, date/lot).

La vision produit complète, les règles non négociables, le backlog et la
méthodologie de travail sont documentés dans [CLAUDE.MD](CLAUDE.MD).

## Structure du dépôt

| Dossier | Contenu | Détails |
|---|---|---|
| [frontend/](frontend/) | React + Vite + TypeScript, Tailwind CSS | [frontend/README.md](frontend/README.md) |
| [backend/](backend/) | Java 21 + Spring Boot 3, Maven | [backend/README.md](backend/README.md) |

## Démarrage rapide

```bash
# Frontend
cd frontend && npm install && npm start

# Backend (nécessite une base PostgreSQL, voir backend/README.md)
cd backend && ./mvnw spring-boot:run
```

## Intégration continue

Le workflow [.github/workflows/ci.yml](.github/workflows/ci.yml) lint,
teste et build le frontend et le backend à chaque push/PR.

## Conventions de commit

Le dépôt utilise [Conventional Commits](https://www.conventionalcommits.org/),
vérifiés via [commitlint.config.js](commitlint.config.js) et les hooks Husky.
