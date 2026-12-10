-- A seller can have more than one store. slug is the public URL key.
-- custom_domain is only a reserved column: nothing checks DNS yet.
-- seller_id is indexed because Postgres does not index foreign keys.

-- Up Migration

CREATE TABLE public.stores (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    seller_id bigint NOT NULL,
    name text NOT NULL,
    slug text NOT NULL,
    description text NOT NULL DEFAULT '',
    logo_url text,
    banner_url text,
    branding jsonb NOT NULL DEFAULT '{}'::jsonb,
    status text NOT NULL DEFAULT 'draft',
    custom_domain text,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT stores_slug_unique UNIQUE (slug),
    CONSTRAINT stores_custom_domain_unique UNIQUE (custom_domain),
    CONSTRAINT stores_seller_id_fkey FOREIGN KEY (seller_id) REFERENCES public.sellers (id) ON DELETE RESTRICT,
    CONSTRAINT stores_name_check CHECK (char_length(btrim(name)) BETWEEN 1 AND 200),
    CONSTRAINT stores_slug_check CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' AND char_length(slug) <= 120),
    CONSTRAINT stores_description_check CHECK (char_length(description) <= 5000),
    CONSTRAINT stores_logo_url_check CHECK (logo_url IS NULL OR char_length(logo_url) BETWEEN 1 AND 2000),
    CONSTRAINT stores_banner_url_check CHECK (banner_url IS NULL OR char_length(banner_url) BETWEEN 1 AND 2000),
    CONSTRAINT stores_branding_check CHECK (jsonb_typeof(branding) = 'object'),
    CONSTRAINT stores_status_check CHECK (status IN ('draft', 'active', 'suspended')),
    CONSTRAINT stores_custom_domain_check CHECK (
        custom_domain IS NULL
        OR custom_domain ~ '^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$'
    )
);

CREATE INDEX stores_seller_id_idx ON public.stores (seller_id);

CREATE TRIGGER stores_set_updated_at
    BEFORE UPDATE ON public.stores
    FOR EACH ROW
    EXECUTE FUNCTION public.amazef_set_updated_at();

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.stores TO amazef_app;
GRANT SELECT ON TABLE public.stores TO amazef_readonly;
GRANT USAGE, SELECT ON SEQUENCE public.stores_id_seq TO amazef_app;
GRANT SELECT ON SEQUENCE public.stores_id_seq TO amazef_readonly;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE public.stores FROM amazef_readonly;

-- Down Migration

DROP TABLE public.stores;
