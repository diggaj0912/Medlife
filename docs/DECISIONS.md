# Decisions

Architecture decisions made without a blocking question, per brief §0. Newest last.

## D-001: Maven, not Gradle, for the API
The brief requires Java 21 + Spring Boot 3.x but names no build tool. Maven gives the simplest Docker and CI
story (`./mvnw verify`, `setup-java` cache) and a plain `pom.xml` for reviewers. **Spring Boot 3.5.16**, with
**springdoc 2.10.1** (built against Boot 3.5.16).

## D-002: Tooling versions follow the Expo SDK pin
Expo SDK 58 pins **React 19.3.0, React Native 0.88.1, TypeScript ~6.0**. The whole monorepo uses the same React
and TypeScript versions, because mismatched React copies in a hoisted monorepo break hooks. Next.js stays on **15.5**
(the brief says 15), which accepts React 19.3. ESLint is **9.x** repo-wide, because `eslint-config-next@15` does not
support ESLint 10.

## D-003: Shared UI = tokens + two thin component sets
`packages/ui` exports `tokens` (TS), `theme.css` (the Tailwind v4 `@theme` mirror, enforced by a unit test),
`format` (INR / 12-hour time helpers), `web` (React DOM + Tailwind classes) and `native` (React Native StyleSheet).
A single cross-platform component layer (Tamagui, or react-native-web everywhere) would couple the SEO-critical
Next.js site to RN rendering. Two thin sets over one token source keep each platform idiomatic.

## D-004: No NativeWind; pnpm `node-linker=hoisted`
NativeWind 4 requires Tailwind v3, while the web apps use Tailwind v4. Running both in one hoisted tree invites
version clashes, so native styling uses `StyleSheet` + tokens (the brief allows "NativeWind or Tamagui"; neither
is required to meet the design). We can revisit when NativeWind on Tailwind v4 is stable. A hoisted `node_modules`
is Expo's recommended pnpm layout for Metro.

## D-005: Mailpit instead of MailHog
MailHog is unmaintained and has no arm64 images. Mailpit is a drop-in replacement (SMTP 1025, UI 8025).

## D-006: API client = openapi-typescript + openapi-fetch
The brief allows orval or openapi-typescript. openapi-fetch is about 6 kB, framework-agnostic and works the
same in RN and Next. TanStack Query wraps it in each app (`unwrap()` turns problem+json into a typed `ApiProblem`).
Spec flow: running API → `pnpm api:spec` → `packages/api-client/openapi.json` (committed) → `schema.gen.ts`.

## D-007: OTP length = 6, configurable
Per brief §2. `medibyte.otp.length` (env `OTP_LENGTH`) is exposed to clients via `GET /api/v1/meta`, so the OTP
screen renders the right number of boxes without a client release.

## D-008: Languages are both a migration and an i18n constant
The language list ships in `V2__languages.sql`: production needs it, so it isn't seed data, and it lets the
server enable or disable a language. `packages/i18n/src/languages.ts` mirrors it for offline first launch. Phase 1
adds a test that compares the two.

## D-009: Mobile tab bar uses JS `Tabs`, not `NativeTabs`
The SDK 58 template defaults to `NativeTabs` (platform-native bar). The Figma bar is custom (blue icons, five labels
including "Your Bookings"), and JS Tabs reproduce it consistently on iOS and Android.

## D-010: Admin role switcher is a dev-only preview
Until Phase 1 JWT auth, `apps/admin` reads `?role=` to preview role-based navigation. It is UI-only: the API
enforces roles with method security, and the switcher is removed when auth lands.

## D-011: Local Java build runs in Docker when no JDK is installed
The dev machine used for Phase 0 has no JDK. `services/api` ships a Maven wrapper (`./mvnw`) for anyone with
JDK 21, and the README documents a Docker-only command (`maven:3.9-eclipse-temurin-21` with the Docker socket
mounted so Testcontainers works).

## D-012: Local object storage is SeaweedFS, not MinIO
MinIO stopped publishing free container images, and the `minio/*` pulls fail on Docker Hub and Quay. Locally we use
SeaweedFS (Apache-2.0) through its S3 gateway on `localhost:9000`, and `amazon/aws-cli` creates the private
buckets. The API only talks plain S3 (AWS SDK with an endpoint override), so prod can use AWS S3 or any
S3-compatible store with no code change. The SeaweedFS identity file is generated at container start from
`S3_ACCESS_KEY`/`S3_SECRET_KEY`, so no credential lives in the repo.

## D-013: Vercel deployment = one project, two Next.js services (draft, pending review)
`vercel.json` defines `web` (public at `/`) and `admin` (public at `/admin`, `basePath: '/admin'`) as Vercel
services on one domain. Neither calls the other, so there are no bindings. The Spring Boot API is a Java container
and is not a Vercel service. It is hosted separately, and the browser reaches it via `NEXT_PUBLIC_API_URL` (the API's
`CORS_ALLOWED_ORIGINS` must include the Vercel domain). `packages/ui` (Storybook) is not deployed. If a Next
server component or route handler later calls the API server-side, that call uses a server-only `API_URL`.

## D-014: Inter is self-hosted via `@fontsource-variable/inter`
`next/font/google` downloads fonts at build time with a 3 s timeout, which stalled admin's first compile for minutes
on a slow network and can fail CI/Vercel builds. The fontsource package bundles the woff2 files, so builds need no
network and no request goes to Google at runtime (better for privacy too).
