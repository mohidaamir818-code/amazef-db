-- One seller profile per user. user_id is unique, and that unique index is
-- the foreign-key index. Status values are the review states for a shop.

-- Up Migration

CREATE TABLE public.sellers (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id bigint NOT NULL,
    business_name text NOT NULL,
    status text NOT NULL DEFAULT 'pending',
    country text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT sellers_user_id_unique UNIQUE (user_id),
    CONSTRAINT sellers_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users (id) ON DELETE RESTRICT,
    CONSTRAINT sellers_business_name_check CHECK (char_length(btrim(business_name)) BETWEEN 1 AND 200),
    CONSTRAINT sellers_status_check CHECK (status IN ('pending', 'approved', 'suspended')),
    CONSTRAINT sellers_country_check CHECK (country ~ '^[A-Z]{2}$')
);

CREATE TRIGGER sellers_set_updated_at
    BEFORE UPDATE ON public.sellers
    FOR EACH ROW
    EXECUTE FUNCTION public.amazef_set_updated_at();

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.sellers TO amazef_app;
GRANT SELECT ON TABLE public.sellers TO amazef_readonly;
GRANT USAGE, SELECT ON SEQUENCE public.sellers_id_seq TO amazef_app;
GRANT SELECT ON SEQUENCE public.sellers_id_seq TO amazef_readonly;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE public.sellers FROM amazef_readonly;

-- Down Migration

DROP TABLE public.sellers;
