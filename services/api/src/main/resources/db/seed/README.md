# Demo seed data

Scripts in this folder run **only** with the `seed` Spring profile (`SPRING_PROFILES_ACTIVE=seed`),
via `spring.flyway.locations=classpath:db/migration,classpath:db/seed`.

Name seed scripts `V<version>.<n>__seed_<topic>.sql` with a version above the schema migration they depend on
(for example `V10.1__seed_hospitals.sql`). Phase 2 adds the Gurugram demo dataset: fictionalized hospitals,
50 doctors, treatments and price ranges.

Phase 0 has no demo data. The reference language list ships as a real migration (`V2__languages.sql`),
because production needs it too.
