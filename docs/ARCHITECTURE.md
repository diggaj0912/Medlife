# Architecture

## Overview

```
 ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
 │ apps/mobile  │  │  apps/web    │  │ apps/admin   │   React clients
 │ Expo Router  │  │ Next.js 15   │  │ Next.js 15   │
 └──────┬───────┘  └──────┬───────┘  └──────┬───────┘
        │   @medibyte/api-client (typed, generated from OpenAPI)
        └────────────────┬┴─────────────────┘
                         │ HTTPS /api/v1  (JWT from Phase 1, Accept-Language, X-Request-Id)
                 ┌───────▼────────┐
                 │ services/api   │  Spring Boot 3.5 · Java 21
                 └─┬─────┬──────┬─┘
        PostgreSQL 16  Redis 7  S3 (SeaweedFS locally)
        + PostGIS      (OTP, locks,  (private buckets,
        + pg_trgm      rate limits)  signed URLs)
```

## Monorepo

| Path | Purpose |
|---|---|
| `apps/mobile` | Patient app (iOS/Android). Expo SDK 58, Expo Router (`src/app`), TanStack Query, Zustand. |
| `apps/web` | Patient web app (`/app`) + public SEO pages (`/`, and `/hospital/[slug]` etc. from Phase 2). |
| `apps/admin` | Partner/admin portal with role-filtered navigation (`src/lib/roles.ts`). |
| `services/api` | REST API, Flyway migrations, OpenAPI. Not a pnpm workspace; built by Maven. |
| `packages/ui` | Design tokens, `theme.css`, formatters, `web` and `native` components, Storybook. |
| `packages/api-client` | `openapi.json` → `schema.gen.ts` + `createApiClient()` / `unwrap()`. |
| `packages/i18n` | i18next resources (en + hi complete, 12 scaffolded), language list, RTL helpers. |
| `packages/config` | Shared tsconfig bases and ESLint flat config. |
| `infra` | Docker Compose for local dev. |

Workspace packages ship **TypeScript source** (no build step). Next.js compiles them via `transpilePackages`;
Metro, Vite and Vitest compile them natively.

## Backend layout (`com.medibyte.api`)

Package-by-feature: each domain module (`meta`, then `auth`, `hospital`, `doctor`, `appointment`, …) holds its
entity, repository, DTO records, MapStruct mapper, service and controller. Cross-cutting code lives in:

- `config`: `AppProperties` (typed `medibyte.*` config), `SecurityConfig` (stateless, CORS allowlist, CSP),
  `OpenApiConfig`.
- `web`: `RequestIdFilter` (X-Request-Id ↔ MDC), `GlobalExceptionHandler` + `ProblemTypes` (RFC 7807 everywhere,
  including 401s from the security entry point).
- `common`: `BaseEntity` (time-ordered UUID PK, `created_at` / `updated_at`).

### Conventions
- All endpoints live under `/api/v1`. Errors are `application/problem+json` with stable `type` URIs and a `requestId`.
- `spring.jpa.hibernate.ddl-auto=validate`: Flyway owns the schema, and Hibernate only checks it.
- Every table has `created_at` / `updated_at`. The `set_updated_at()` trigger keeps them right for non-JPA writes.
- `audit_logs` is append-only (a DB trigger rejects UPDATE and DELETE).
- Demo data lives in `db/seed` and runs only with the `seed` profile (on by default in Docker Compose).
- Logs are human-readable locally and ECS JSON in containers (`LOG_FORMAT=ecs`). Every line carries the request id.

## API contract flow

1. Change a controller or DTO in `services/api`.
2. `pnpm stack:up` (or run the API), then `pnpm api:spec`. This fetches `/v3/api-docs` and regenerates
   `packages/api-client/src/schema.gen.ts`.
3. Clients get compile errors wherever the contract changed.

## Design tokens

`packages/ui/src/tokens.ts` is the source of truth. `theme.css` mirrors the colors as Tailwind v4 `@theme`
variables, and `tokens.test.ts` fails if they drift. Native components read the TS tokens directly. Dark-mode
values are reserved in `darkColors` (Phase 9).
