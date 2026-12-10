-- Reversible example migration for the SQL Editor walkthrough.
-- Apply with `npm run migrate:up`; roll back with `npm run migrate:down`
-- while this is the latest applied migration.

-- Up Migration

CREATE TABLE public.sql_editor_demo_notes (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title text NOT NULL CHECK (char_length(btrim(title)) BETWEEN 1 AND 160),
    created_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO public.sql_editor_demo_notes (title)
VALUES ('First migration test');

-- Down Migration

DROP TABLE public.sql_editor_demo_notes;
