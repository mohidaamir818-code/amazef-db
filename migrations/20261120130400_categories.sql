-- Category tree. path is a materialized path of ids, such as /3/9/12/.
-- The CHECK blocks a row from parenting itself. The trigger blocks a longer
-- cycle and rewrites path and depth, including descendants after a move.
-- An advisory lock keeps two parent changes from building a cycle together.
-- parent_id is indexed because Postgres does not index foreign keys.

-- Up Migration

CREATE FUNCTION public.amazef_categories_set_path()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog, public
AS $$
DECLARE
    parent_path text;
    parent_depth integer;
    walk_id bigint;
    steps integer := 0;
BEGIN
    IF current_setting('amazef.skip_category_path', true) = 'on' THEN
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' AND NEW.parent_id IS NOT DISTINCT FROM OLD.parent_id THEN
        NEW.path = OLD.path;
        NEW.depth = OLD.depth;
        RETURN NEW;
    END IF;
    -- The CHECK constraint categories_parent_not_self rejects this case.
    IF NEW.parent_id IS NOT DISTINCT FROM NEW.id THEN
        RETURN NEW;
    END IF;

    PERFORM pg_advisory_xact_lock(841394);

    IF NEW.parent_id IS NOT NULL THEN
        walk_id := NEW.parent_id;
        WHILE walk_id IS NOT NULL LOOP
            IF walk_id = NEW.id THEN
                RAISE EXCEPTION 'category parent cycle';
            END IF;
            steps := steps + 1;
            IF steps > 32 THEN
                RAISE EXCEPTION 'category depth exceeds 32';
            END IF;
            SELECT parent_id INTO walk_id
            FROM public.categories
            WHERE id = walk_id;
        END LOOP;

        SELECT path, depth INTO parent_path, parent_depth
        FROM public.categories
        WHERE id = NEW.parent_id;
        IF NOT FOUND THEN
            RAISE EXCEPTION 'category parent does not exist';
        END IF;
        NEW.depth := parent_depth + 1;
        NEW.path := parent_path || NEW.id::text || '/';
    ELSE
        NEW.depth := 0;
        NEW.path := '/' || NEW.id::text || '/';
    END IF;
    RETURN NEW;
END;
$$;

CREATE FUNCTION public.amazef_categories_refresh_descendants()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog, public
AS $$
BEGIN
    IF current_setting('amazef.skip_category_path', true) = 'on' THEN
        RETURN NULL;
    END IF;
    IF NEW.path = OLD.path AND NEW.depth = OLD.depth THEN
        RETURN NULL;
    END IF;

    PERFORM set_config('amazef.skip_category_path', 'on', true);
    UPDATE public.categories AS child
    SET
        path = NEW.path || substr(child.path, char_length(OLD.path) + 1),
        depth = child.depth + (NEW.depth - OLD.depth)
    WHERE child.path LIKE OLD.path || '%'
      AND child.id <> NEW.id;
    PERFORM set_config('amazef.skip_category_path', 'off', true);
    RETURN NULL;
END;
$$;

REVOKE ALL ON FUNCTION public.amazef_categories_set_path() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.amazef_categories_refresh_descendants() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.amazef_categories_set_path() TO amazef_app;
GRANT EXECUTE ON FUNCTION public.amazef_categories_refresh_descendants() TO amazef_app;

CREATE TABLE public.categories (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    parent_id bigint,
    name text NOT NULL,
    slug text NOT NULL,
    path text NOT NULL,
    depth integer NOT NULL,
    position integer NOT NULL DEFAULT 0,
    is_active boolean NOT NULL DEFAULT true,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT categories_slug_unique UNIQUE (slug),
    CONSTRAINT categories_sibling_position_unique UNIQUE NULLS NOT DISTINCT (parent_id, position),
    CONSTRAINT categories_parent_id_fkey FOREIGN KEY (parent_id) REFERENCES public.categories (id) ON DELETE RESTRICT,
    CONSTRAINT categories_parent_not_self CHECK (parent_id IS DISTINCT FROM id),
    CONSTRAINT categories_name_check CHECK (char_length(btrim(name)) BETWEEN 1 AND 200),
    CONSTRAINT categories_slug_check CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' AND char_length(slug) <= 120),
    CONSTRAINT categories_path_check CHECK (path ~ '^(/[0-9]+)+/$'),
    CONSTRAINT categories_depth_check CHECK (depth BETWEEN 0 AND 32),
    CONSTRAINT categories_position_check CHECK (position >= 0)
);

CREATE INDEX categories_parent_id_idx ON public.categories (parent_id);

CREATE TRIGGER categories_set_path
    BEFORE INSERT OR UPDATE ON public.categories
    FOR EACH ROW
    EXECUTE FUNCTION public.amazef_categories_set_path();

CREATE TRIGGER categories_refresh_descendants
    AFTER UPDATE OF parent_id ON public.categories
    FOR EACH ROW
    EXECUTE FUNCTION public.amazef_categories_refresh_descendants();

CREATE TRIGGER categories_set_updated_at
    BEFORE UPDATE ON public.categories
    FOR EACH ROW
    EXECUTE FUNCTION public.amazef_set_updated_at();

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.categories TO amazef_app;
GRANT SELECT ON TABLE public.categories TO amazef_readonly;
GRANT USAGE, SELECT ON SEQUENCE public.categories_id_seq TO amazef_app;
GRANT SELECT ON SEQUENCE public.categories_id_seq TO amazef_readonly;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE public.categories FROM amazef_readonly;

-- Down Migration

DROP TABLE public.categories;
DROP FUNCTION public.amazef_categories_refresh_descendants();
DROP FUNCTION public.amazef_categories_set_path();
