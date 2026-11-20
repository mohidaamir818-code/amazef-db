-- Sellable SKU of a product. store_id and currency are copied from the
-- product and the foreign key rejects a mismatch, so a SKU is unique per
-- store and a variant cannot be priced in another currency.
-- product_id is indexed for the product foreign key. store_id is the
-- leading column of the SKU unique index. (id, product_id) is the target
-- images use to prove a picture belongs to this variant's product.
-- One variant per product may be the default.

-- Up Migration

CREATE TABLE public.product_variants (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_id bigint NOT NULL,
    store_id bigint NOT NULL,
    sku text NOT NULL,
    price integer NOT NULL,
    compare_at_price integer,
    currency text NOT NULL DEFAULT 'GBP',
    stock_quantity integer NOT NULL DEFAULT 0,
    options jsonb NOT NULL DEFAULT '{}'::jsonb,
    is_default boolean NOT NULL DEFAULT false,
    status text NOT NULL DEFAULT 'active',
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT product_variants_store_sku_unique UNIQUE (store_id, sku),
    CONSTRAINT product_variants_id_product_unique UNIQUE (id, product_id),
    CONSTRAINT product_variants_product_scope_fkey FOREIGN KEY (product_id, store_id, currency) REFERENCES public.products (id, store_id, currency) ON DELETE RESTRICT,
    CONSTRAINT product_variants_sku_check CHECK (sku ~ '^[A-Za-z0-9][A-Za-z0-9._-]{0,79}$'),
    CONSTRAINT product_variants_price_check CHECK (price >= 0),
    CONSTRAINT product_variants_compare_at_price_check CHECK (
        compare_at_price IS NULL OR (compare_at_price >= 0 AND compare_at_price >= price)
    ),
    CONSTRAINT product_variants_currency_check CHECK (currency ~ '^[A-Z]{3}$'),
    CONSTRAINT product_variants_stock_quantity_check CHECK (stock_quantity >= 0),
    CONSTRAINT product_variants_options_check CHECK (jsonb_typeof(options) = 'object'),
    CONSTRAINT product_variants_status_check CHECK (status IN ('active', 'inactive'))
);

CREATE UNIQUE INDEX product_variants_one_default_idx
    ON public.product_variants (product_id)
    WHERE is_default;

CREATE INDEX product_variants_product_id_idx ON public.product_variants (product_id);

CREATE TRIGGER product_variants_set_updated_at
    BEFORE UPDATE ON public.product_variants
    FOR EACH ROW
    EXECUTE FUNCTION public.amazef_set_updated_at();

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.product_variants TO amazef_app;
GRANT SELECT ON TABLE public.product_variants TO amazef_readonly;
GRANT USAGE, SELECT ON SEQUENCE public.product_variants_id_seq TO amazef_app;
GRANT SELECT ON SEQUENCE public.product_variants_id_seq TO amazef_readonly;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE public.product_variants FROM amazef_readonly;

-- Down Migration

DROP TABLE public.product_variants;
