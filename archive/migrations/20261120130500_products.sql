-- A product belongs to one store and one category. slug is unique inside
-- the store, not across the whole market. Prices are integer minor units.
-- currency defaults to GBP. The (id, store_id, currency) unique key lets
-- variants prove they belong to this product and use its currency.
-- store_id is the leading column of the slug unique index, so that index
-- also serves the store foreign key. category_id has its own index.

-- Up Migration

CREATE TABLE public.products (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    store_id bigint NOT NULL,
    category_id bigint NOT NULL,
    title text NOT NULL,
    slug text NOT NULL,
    description text NOT NULL DEFAULT '',
    status text NOT NULL DEFAULT 'draft',
    base_price integer NOT NULL,
    currency text NOT NULL DEFAULT 'GBP',
    attributes jsonb NOT NULL DEFAULT '{}'::jsonb,
    brand text,
    published_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT products_store_slug_unique UNIQUE (store_id, slug),
    CONSTRAINT products_id_store_currency_unique UNIQUE (id, store_id, currency),
    CONSTRAINT products_store_id_fkey FOREIGN KEY (store_id) REFERENCES public.stores (id) ON DELETE RESTRICT,
    CONSTRAINT products_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.categories (id) ON DELETE RESTRICT,
    CONSTRAINT products_title_check CHECK (char_length(btrim(title)) BETWEEN 1 AND 300),
    CONSTRAINT products_slug_check CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' AND char_length(slug) <= 120),
    CONSTRAINT products_description_check CHECK (char_length(description) <= 20000),
    CONSTRAINT products_status_check CHECK (status IN ('draft', 'active', 'archived')),
    CONSTRAINT products_base_price_check CHECK (base_price >= 0),
    CONSTRAINT products_currency_check CHECK (currency ~ '^[A-Z]{3}$'),
    CONSTRAINT products_attributes_check CHECK (jsonb_typeof(attributes) = 'object'),
    CONSTRAINT products_brand_check CHECK (brand IS NULL OR char_length(btrim(brand)) BETWEEN 1 AND 120)
);

CREATE INDEX products_category_id_idx ON public.products (category_id);

CREATE TRIGGER products_set_updated_at
    BEFORE UPDATE ON public.products
    FOR EACH ROW
    EXECUTE FUNCTION public.amazef_set_updated_at();

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.products TO amazef_app;
GRANT SELECT ON TABLE public.products TO amazef_readonly;
GRANT USAGE, SELECT ON SEQUENCE public.products_id_seq TO amazef_app;
GRANT SELECT ON SEQUENCE public.products_id_seq TO amazef_readonly;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE public.products FROM amazef_readonly;

-- Down Migration

DROP TABLE public.products;
