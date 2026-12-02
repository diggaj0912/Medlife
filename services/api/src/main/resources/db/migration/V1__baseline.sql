-- MEDIBYTE baseline: extensions + shared helpers used by every later migration.

CREATE EXTENSION IF NOT EXISTS postgis;   -- geo "near me" search (Phase 2)
CREATE EXTENSION IF NOT EXISTS pg_trgm;   -- fuzzy search (Phase 2)
CREATE EXTENSION IF NOT EXISTS pgcrypto;  -- gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS citext;    -- case-insensitive slugs / emails

-- Keeps updated_at correct even for writes that bypass JPA (SQL scripts, admin fixes).
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS trigger AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Append-only audit trail (DPDP breach readiness). Written by an AOP aspect from Phase 1 onward.
CREATE TABLE audit_logs (
    id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_id     uuid,
    actor_role   text,
    action       text        NOT NULL,
    entity_type  text,
    entity_id    text,
    request_id   text,
    ip_address   inet,
    metadata     jsonb       NOT NULL DEFAULT '{}'::jsonb,
    created_at   timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_audit_logs_actor   ON audit_logs (actor_id, created_at DESC);
CREATE INDEX idx_audit_logs_entity  ON audit_logs (entity_type, entity_id);

-- Audit rows must never be edited or removed by the application role.
CREATE OR REPLACE FUNCTION audit_logs_immutable() RETURNS trigger AS $$
BEGIN
    RAISE EXCEPTION 'audit_logs is append-only';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_audit_logs_immutable
    BEFORE UPDATE OR DELETE ON audit_logs
    FOR EACH ROW EXECUTE FUNCTION audit_logs_immutable();
