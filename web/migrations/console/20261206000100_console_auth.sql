-- Up Migration

CREATE TABLE public.users (
    id uuid PRIMARY KEY,
    full_name text NOT NULL CHECK (char_length(btrim(full_name)) BETWEEN 1 AND 80),
    email text NOT NULL UNIQUE,
    password_hash text NOT NULL,
    status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'disabled')),
    is_admin boolean NOT NULL DEFAULT false,
    created_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT users_email_lowercase_check CHECK (email = lower(email) AND email = btrim(email)),
    CONSTRAINT users_password_hash_check CHECK (char_length(password_hash) BETWEEN 40 AND 255)
);

CREATE TABLE public.sessions (
    token_hash bytea PRIMARY KEY CHECK (octet_length(token_hash) = 32),
    csrf_hash bytea NOT NULL CHECK (octet_length(csrf_hash) = 32),
    user_id uuid NOT NULL REFERENCES public.users (id) ON DELETE CASCADE,
    expires_at timestamptz NOT NULL,
    revoked_at timestamptz,
    ip inet,
    user_agent text CHECK (user_agent IS NULL OR char_length(user_agent) <= 1024),
    created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX sessions_user_id_idx ON public.sessions (user_id);
CREATE INDEX sessions_expires_at_idx ON public.sessions (expires_at);

CREATE TABLE public.organizations (
    id uuid PRIMARY KEY,
    name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 120),
    slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' AND char_length(slug) <= 120),
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.memberships (
    organization_id uuid NOT NULL REFERENCES public.organizations (id) ON DELETE CASCADE,
    user_id uuid NOT NULL REFERENCES public.users (id) ON DELETE CASCADE,
    role text NOT NULL CHECK (role IN ('owner', 'admin', 'member')),
    created_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (organization_id, user_id)
);
CREATE INDEX memberships_user_id_idx ON public.memberships (user_id, organization_id);

CREATE TABLE public.projects (
    id uuid PRIMARY KEY,
    organization_id uuid NOT NULL REFERENCES public.organizations (id) ON DELETE CASCADE,
    name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 120),
    slug text NOT NULL CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' AND char_length(slug) <= 120),
    status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'disabled')),
    region text NOT NULL DEFAULT 'us-east' CHECK (region IN ('us-east', 'us-west', 'eu-west', 'ap-southeast')),
    plan text NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'pro')),
    data_api_enabled boolean NOT NULL DEFAULT true,
    auto_api boolean NOT NULL DEFAULT false,
    auto_rls boolean NOT NULL DEFAULT false,
    created_at timestamptz NOT NULL DEFAULT now(),
    UNIQUE (organization_id, slug)
);
CREATE INDEX projects_organization_id_idx ON public.projects (organization_id);

CREATE TABLE public.audit_log (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    actor_user_id uuid REFERENCES public.users (id) ON DELETE SET NULL,
    action text NOT NULL CHECK (char_length(action) BETWEEN 1 AND 120),
    target_type text NOT NULL CHECK (char_length(target_type) BETWEEN 1 AND 80),
    target_id uuid,
    metadata jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
    created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX audit_log_created_at_idx ON public.audit_log (created_at DESC);
CREATE INDEX audit_log_actor_idx ON public.audit_log (actor_user_id, created_at DESC);

-- Persisted limits work across app restarts and multiple instances.
CREATE TABLE public.login_rate_limits (
    dimension text NOT NULL CHECK (dimension IN ('ip', 'email')),
    subject_hash bytea NOT NULL CHECK (octet_length(subject_hash) = 32),
    attempts integer NOT NULL DEFAULT 0 CHECK (attempts >= 0),
    window_started_at timestamptz NOT NULL DEFAULT now(),
    blocked_until timestamptz,
    updated_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (dimension, subject_hash)
);

REVOKE ALL ON TABLE public.users, public.sessions, public.organizations, public.memberships,
    public.projects, public.audit_log, public.login_rate_limits FROM PUBLIC;
GRANT SELECT ON public.users TO console_app;
GRANT INSERT (id, full_name, email, password_hash, status) ON public.users TO console_app;
GRANT SELECT, INSERT ON public.sessions TO console_app;
GRANT UPDATE (revoked_at) ON public.sessions TO console_app;
GRANT SELECT, INSERT ON public.organizations, public.memberships, public.projects TO console_app;
GRANT INSERT ON public.audit_log TO console_app;
GRANT USAGE, SELECT ON SEQUENCE public.audit_log_id_seq TO console_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.login_rate_limits TO console_app;

-- Down Migration

DROP TABLE public.login_rate_limits;
DROP TABLE public.audit_log;
DROP TABLE public.projects;
DROP TABLE public.memberships;
DROP TABLE public.organizations;
DROP TABLE public.sessions;
DROP TABLE public.users;
