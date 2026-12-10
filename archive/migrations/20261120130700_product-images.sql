-- Pictures for a product. variant_id is null when the picture belongs to
-- the product as a whole. When it is set, (variant_id, product_id) must
-- match a variant of this same product. thumbnail_path, card_path, and
-- full_path are stored separately from the original storage_key.
-- product_id is the leading column of the position unique index.
-- variant_id has its own index because Postgres does not index foreign keys.

-- Up Migration

CREATE TABLE public.product_images (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_id bigint NOT NULL,
    variant_id bigint,
    storage_key text NOT NULL,
    alt_text text NOT NULL DEFAULT '',
    position integer NOT NULL DEFAULT 0,
    width integer NOT NULL,
    height integer NOT NULL,
    thumbnail_path text NOT NULL,
    card_path text NOT NULL,
    full_path text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT product_images_product_position_unique UNIQUE (product_id, position),
    CONSTRAINT product_images_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products (id) ON DELETE RESTRICT,
    CONSTRAINT product_images_variant_product_fkey FOREIGN KEY (variant_id, product_id) REFERENCES public.product_variants (id, product_id) ON DELETE RESTRICT,
    CONSTRAINT product_images_storage_key_check CHECK (
        storage_key ~ '^[A-Za-z0-9._/-]+$'
        AND storage_key !~ '\.\.'
        AND char_length(storage_key) <= 500
    ),
    CONSTRAINT product_images_thumbnail_path_check CHECK (
        thumbnail_path ~ '^[A-Za-z0-9._/-]+$'
        AND thumbnail_path !~ '\.\.'
        AND char_length(thumbnail_path) <= 500
    ),
    CONSTRAINT product_images_card_path_check CHECK (
        card_path ~ '^[A-Za-z0-9._/-]+$'
        AND card_path !~ '\.\.'
        AND char_length(card_path) <= 500
    ),
    CONSTRAINT product_images_full_path_check CHECK (
        full_path ~ '^[A-Za-z0-9._/-]+$'
        AND full_path !~ '\.\.'
        AND char_length(full_path) <= 500
    ),
    CONSTRAINT product_images_alt_text_check CHECK (char_length(alt_text) <= 300),
    CONSTRAINT product_images_position_check CHECK (position >= 0),
    CONSTRAINT product_images_width_check CHECK (width > 0),
    CONSTRAINT product_images_height_check CHECK (height > 0)
);

CREATE INDEX product_images_variant_id_idx ON public.product_images (variant_id);

CREATE TRIGGER product_images_set_updated_at
    BEFORE UPDATE ON public.product_images
    FOR EACH ROW
    EXECUTE FUNCTION public.amazef_set_updated_at();

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.product_images TO amazef_app;
GRANT SELECT ON TABLE public.product_images TO amazef_readonly;
GRANT USAGE, SELECT ON SEQUENCE public.product_images_id_seq TO amazef_app;
GRANT SELECT ON SEQUENCE public.product_images_id_seq TO amazef_readonly;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE public.product_images FROM amazef_readonly;

-- Down Migration

DROP TABLE public.product_images;
