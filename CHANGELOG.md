# Changelog

## [0.1.0] Phase 0: Foundation (2026-12-02)

### Added
- pnpm + Turborepo monorepo: `apps/{mobile,web,admin}`, `services/api`, `packages/{ui,api-client,i18n,config}`.
- **API** (Spring Boot 3.5.16, Java 21): Flyway baseline (PostGIS, pg_trgm, pgcrypto, citext, `set_updated_at`,
  append-only `audit_logs`), `languages` reference table, `GET /api/v1/meta` and `/api/v1/meta/languages`,
  stateless security with a CORS allowlist and CSP, RFC 7807 errors (including 401), `X-Request-Id` propagation,
  ECS JSON logging, Actuator health/metrics, springdoc OpenAPI + Swagger UI, MapStruct, `seed` profile,
  multi-stage non-root Dockerfile.
- **Infra:** Docker Compose with PostGIS 16, Redis 7, S3-compatible storage (SeaweedFS, + private buckets), Mailpit and the API.
- **packages/ui:** design tokens, Tailwind v4 theme, INR / 12-hour formatters, 19 web components (Storybook)
  and 10 native components.
- **packages/api-client:** OpenAPI-generated types, `createApiClient` (auth + Accept-Language middleware),
  `unwrap` → `ApiProblem`.
- **packages/i18n:** 14 languages (en + hi complete, 12 scaffolded with English fallback), Urdu RTL.
- **Mobile:** Expo SDK 58 shell with 5 localized bottom tabs, a Home with the category grid and API status,
  and a Maestro smoke flow.
- **Web:** landing page (hero, 8 services, how it works, trust, app download), a responsive `/app` shell (top nav
  on desktop, bottom tabs on mobile), robots.txt, security headers, Playwright smoke tests.
- **Admin:** portal shell with role-filtered navigation for all 8 roles.
- **CI:** GitHub Actions for JS (lint, typecheck, test, build), Playwright, `mvn verify` with Testcontainers,
  and the Docker image build.
