# MEDIBYTE Healthcare

An Indian healthcare super-app. Patients use it to discover hospitals and doctors, compare treatment costs, book
consultations, labs and medicines, find blood, and use insurance and government schemes.

- `apps/mobile`: Expo (iOS/Android) patient app
- `apps/web`: Next.js patient web app + public SEO site
- `apps/admin`: partner/admin portal
- `services/api`: Spring Boot API (Java 21, PostgreSQL + PostGIS, Redis, S3)

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/DECISIONS.md](docs/DECISIONS.md).

## Prerequisites

- Node ≥ 20.18 and pnpm 9 (`corepack enable`, or prefix commands with `npx pnpm@9.15.0`)
- Docker Desktop
- JDK 21 (optional: the API also builds inside Docker)

> **Tip:** keep the repo **outside OneDrive or Dropbox**. Syncing hundreds of thousands of `node_modules` files
> makes installs very slow and can lock files mid-build.

## Run it

```bash
pnpm install
pnpm stack:up          # Postgres+PostGIS, Redis, S3 (SeaweedFS), Mailpit and the API (http://localhost:8080)
pnpm dev               # web → http://localhost:3000 · admin → http://localhost:3001/admin
pnpm dev:mobile        # Expo dev server (press a / i, or scan with Expo Go)
pnpm storybook         # component library → http://localhost:6006
```

| URL | What |
|---|---|
| http://localhost:8080/swagger-ui.html | API docs |
| http://localhost:8080/actuator/health | API health |
| http://localhost:9000 | S3 endpoint (SeaweedFS; dev keys `medibyte` / `medibyte-dev-secret`) |
| http://localhost:8025 | Mailpit (captured email) |

Copy each `.env.example` to `.env` (in `apps/web`, `apps/admin`, `apps/mobile`, `infra`) to override defaults.
On an Android emulator, set `EXPO_PUBLIC_API_URL=http://10.0.2.2:8080`.

## Quality gates

```bash
pnpm lint && pnpm typecheck && pnpm test        # all JS workspaces (Turborepo)
pnpm --filter @medibyte/web e2e                 # Playwright (run `pnpm --filter @medibyte/web exec playwright install chromium` once)
maestro test apps/mobile/maestro/smoke.yaml     # mobile smoke (needs an emulator)

cd services/api && ./mvnw verify                # unit + Testcontainers integration tests (JDK 21)
```

No local JDK? Run the API build in Docker (Git Bash):

```bash
cd services/api
MSYS_NO_PATHCONV=1 docker run --rm -v "$(pwd -W)":/workspace -v /var/run/docker.sock:/var/run/docker.sock \
  -v medibyte-m2:/root/.m2 -w /workspace -e TESTCONTAINERS_HOST_OVERRIDE=host.docker.internal \
  maven:3.9-eclipse-temurin-21 mvn -B verify
```
(On macOS/Linux, use `"$PWD"` and drop `MSYS_NO_PATHCONV=1`.)

## Updating the API contract

```bash
pnpm stack:up && pnpm api:spec   # fetch /v3/api-docs → packages/api-client/openapi.json → schema.gen.ts
```

## Roadmap

| Phase | Scope | Status |
|---|---|---|
| 0 | Foundation | ✅ |
| 1 | Auth & onboarding | |
| 2 | Discovery (home, search, hospitals, doctors, SEO) | |
| 3 | Appointments & payments | |
| 4 | Video consultation | |
| 5 | Treatments & cost comparison | |
| 6 | Lab tests & medicines | |
| 7 | Insurance & schemes | |
| 8 | Blood bank, stay/food/travel | |
| 9 | Hardening & launch | |
