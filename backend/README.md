# Hikaku — Backend (API)

API REST du moteur de notation Qualité/Fiabilité des whey et compléments
alimentaires. Voir la vision produit, les règles non négociables et le
moteur de scoring dans [../CLAUDE.MD](../CLAUDE.MD).

## Stack

- Java 21 (LTS) + Spring Boot 3, build Maven
- PostgreSQL + Spring Data JPA / Hibernate + Flyway (migrations)
- OpenAPI via springdoc (spec consommée par le frontend pour générer son
  client TypeScript)
- Tests : JUnit 5, Mockito, MockMvc/REST Assured, Testcontainers

## Prérequis

- JDK 21
- PostgreSQL (local ou via conteneur) — voir la configuration ci-dessous

## Configuration

La connexion base de données est définie dans
[src/main/resources/application.yml](src/main/resources/application.yml)
et surchargeable par variables d'environnement :

| Variable | Défaut |
|---|---|
| `DB_HOST` | `localhost` |
| `DB_PORT` | `5432` |
| `DB_NAME` | `wheyrating` |
| `DB_USER` | `wheyrating` |
| `DB_PASSWORD` | `wheyrating` |

Les migrations Flyway se trouvent dans
[src/main/resources/db/migration](src/main/resources/db/migration).

## Lancer l'application

```bash
./mvnw spring-boot:run
```

Documentation OpenAPI disponible ensuite sur `/swagger-ui.html` une fois
le serveur démarré.

## Tests

```bash
./mvnw test
```

Les tests d'intégration s'appuient sur Testcontainers (Docker requis).

## Qualité de code

```bash
./mvnw spotless:check      # formatage (Google Java Format / Palantir)
./mvnw spotless:apply      # applique le formatage
./mvnw checkstyle:check
./mvnw pmd:check
./mvnw spotbugs:check
./mvnw test jacoco:report  # couverture, seuil minimal sur le package scoring
```

## Architecture

Architecture en couches stricte, respect des principes SOLID (détail dans
[../CLAUDE.MD](../CLAUDE.MD)), notamment sur le moteur de notation :

```
com.wheyrating.api
├── controller   # Controller → Service → Repository, aucune logique métier ici
├── service
├── repository
├── domain        # entités JPA
├── dto            # DTOs distincts des entités, jamais exposées directement
└── scoring        # moteur de notation : chaque règle = ScoringRule, sourcée (EFSA/ANSES/…)
```

TDD strict sur le package `scoring` : le test précède toujours
l'implémentation (cycle Red → Green → Refactor).
