-- Shared catalogue trigger. Each later table calls this before UPDATE so
-- updated_at moves even when the application forgets to set it.
-- Invoker rights: the role that writes the row is the role that runs it.
-- amazef_app is granted EXECUTE. PUBLIC is not.

-- Up Migration

CREATE FUNCTION public.amazef_set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog
AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.amazef_set_updated_at() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.amazef_set_updated_at() TO amazef_app;

-- Down Migration

DROP FUNCTION public.amazef_set_updated_at();
