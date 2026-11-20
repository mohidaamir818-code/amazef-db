-- Buyers and seller accounts. Email is stored lowercase, so uniqueness is
-- case-insensitive without the citext extension (that extension would need
-- CREATE on the database, which amazef_migrator does not have).
-- password_hash is a hash, never a plain password.
-- amazef_readonly receives named columns only, so password_hash is not
-- included. Do not grant table-level SELECT on this table to amazef_readonly:
-- that grant covers every column, including the hash. amazef_app keeps
-- table-level SELECT so the Node backend can verify a login.

-- Up Migration

CREATE FUNCTION public.amazef_users_normalize_email()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog
AS $$
BEGIN
    NEW.email = lower(btrim(NEW.email));
    RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.amazef_users_normalize_email() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.amazef_users_normalize_email() TO amazef_app;

CREATE TABLE public.users (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email text NOT NULL,
    password_hash text NOT NULL,
    full_name text NOT NULL,
    status text NOT NULL DEFAULT 'pending',
    email_verified_at timestamptz,
    last_login_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT users_email_unique UNIQUE (email),
    CONSTRAINT users_email_lowercase CHECK (email = lower(email)),
    CONSTRAINT users_email_shape CHECK (email ~ '^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$' AND char_length(email) <= 254),
    CONSTRAINT users_password_hash_shape CHECK (char_length(password_hash) BETWEEN 20 AND 512 AND password_hash !~ '[[:space:]]' AND password_hash <> email),
    CONSTRAINT users_full_name_check CHECK (char_length(btrim(full_name)) BETWEEN 1 AND 200),
    CONSTRAINT users_status_check CHECK (status IN ('pending', 'active', 'suspended'))
);

COMMENT ON COLUMN public.users.password_hash IS
    'Password hash only. amazef_app may read it to verify a login. amazef_readonly has no SELECT on this column.';

CREATE TRIGGER users_normalize_email
    BEFORE INSERT OR UPDATE OF email ON public.users
    FOR EACH ROW
    EXECUTE FUNCTION public.amazef_users_normalize_email();

CREATE TRIGGER users_set_updated_at
    BEFORE UPDATE ON public.users
    FOR EACH ROW
    EXECUTE FUNCTION public.amazef_set_updated_at();

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.users TO amazef_app;
GRANT USAGE, SELECT ON SEQUENCE public.users_id_seq TO amazef_app;

REVOKE SELECT ON TABLE public.users FROM amazef_readonly;
GRANT SELECT (
    id,
    email,
    full_name,
    status,
    email_verified_at,
    last_login_at,
    created_at,
    updated_at
) ON TABLE public.users TO amazef_readonly;
GRANT SELECT ON SEQUENCE public.users_id_seq TO amazef_readonly;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE public.users FROM amazef_readonly;

-- Down Migration

DROP TABLE public.users;
DROP FUNCTION public.amazef_users_normalize_email();
