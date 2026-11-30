-- Portfolio schema. Idempotent so `npm run db:migrate` can run on every deploy.

CREATE TABLE IF NOT EXISTS projects (
  slug        TEXT PRIMARY KEY CHECK (slug ~ '^[a-z0-9-]+$'),
  name        TEXT NOT NULL,
  layout      TEXT NOT NULL CHECK (layout IN ('case-study', 'placeholder')),
  next_slug   TEXT REFERENCES projects (slug) DEFERRABLE INITIALLY DEFERRED,
  details     JSONB NOT NULL DEFAULT '{}'::jsonb,
  published   BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Cards in the "Our projects" gallery. Several cards can point at one project page.
CREATE TABLE IF NOT EXISTS work_items (
  id            TEXT PRIMARY KEY,
  project_slug  TEXT REFERENCES projects (slug) ON DELETE SET NULL,
  title         TEXT NOT NULL,
  description   TEXT NOT NULL,
  categories    TEXT[] NOT NULL DEFAULT '{}',
  status        TEXT NOT NULL CHECK (status IN ('flagship', 'live', 'client', 'concept', 'soon')),
  art           JSONB NOT NULL DEFAULT '{"kind":"placeholder"}'::jsonb,
  wide          BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order    INTEGER NOT NULL DEFAULT 0,
  published     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS work_items_order_idx ON work_items (sort_order) WHERE published;

-- Enquiries from the contact page.
CREATE TABLE IF NOT EXISTS contact_messages (
  id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL,
  website       TEXT,
  project_type  TEXT NOT NULL,
  message       TEXT NOT NULL DEFAULT '',
  user_agent    TEXT,
  status        TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'replied', 'archived')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS contact_messages_email_time_idx ON contact_messages (email, created_at DESC);
