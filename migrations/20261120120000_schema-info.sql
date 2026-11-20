-- Harmless marker so migrate:up and migrate:down have something to apply.
-- amazef_migrator owns new tables. Default privileges let amazef_app change
-- rows and amazef_readonly read them. Neither role can create or drop this.

-- Up Migration

CREATE TABLE public.schema_info (
    id smallint PRIMARY KEY,
    note text NOT NULL
);

INSERT INTO public.schema_info (id, note)
VALUES (1, 'amazef-db');

-- Down Migration

DROP TABLE public.schema_info;
