#!/bin/sh
# Idempotent roles for Amazef.
# Creates amazef_migrator, amazef_app, and amazef_readonly when missing, then
# resets passwords and privileges so a second run ends in the same place.
#
# The official Postgres image sources this file when the executable bit is
# missing. Do not call `exit 0` here. `exit 1` is only for refusal.
#
# Passwords are written to a mode-0600 file and passed to psql with -f.
# They are not placed on the psql command line, which `docker top` would show.

fail() {
  echo "roles init: $1" >&2
  exit 1
}

require_name() {
  label=$1
  value=$2
  expected=$3
  if [ "$value" != "$expected" ]; then
    fail "$label must be $expected"
  fi
}

require_password() {
  label=$1
  value=$2
  user=$3
  length=${#value}
  if [ "$length" -lt 32 ] || [ "$length" -gt 128 ]; then
    fail "$label must be 32 to 128 characters"
  fi
  case "$value" in
    *[!A-Za-z0-9]*) fail "$label must contain only letters and digits" ;;
  esac
  if [ "$value" = "$user" ]; then
    fail "$label must not equal its user name"
  fi
}

if [ -z "${POSTGRES_USER:-}" ] || [ -z "${POSTGRES_PASSWORD:-}" ] || [ -z "${POSTGRES_DB:-}" ]; then
  fail "POSTGRES_USER, POSTGRES_PASSWORD, and POSTGRES_DB must be set"
fi
if [ -z "${MIGRATOR_DB_USER:-}" ] || [ -z "${MIGRATOR_DB_PASSWORD:-}" ]; then
  fail "MIGRATOR_DB_USER and MIGRATOR_DB_PASSWORD must be set"
fi
if [ -z "${APP_DB_USER:-}" ] || [ -z "${APP_DB_PASSWORD:-}" ]; then
  fail "APP_DB_USER and APP_DB_PASSWORD must be set"
fi
if [ -z "${READONLY_DB_USER:-}" ] || [ -z "${READONLY_DB_PASSWORD:-}" ]; then
  fail "READONLY_DB_USER and READONLY_DB_PASSWORD must be set"
fi

require_name POSTGRES_USER "$POSTGRES_USER" amazef_admin
require_name POSTGRES_DB "$POSTGRES_DB" amazef
require_name MIGRATOR_DB_USER "$MIGRATOR_DB_USER" amazef_migrator
require_name APP_DB_USER "$APP_DB_USER" amazef_app
require_name READONLY_DB_USER "$READONLY_DB_USER" amazef_readonly

require_password POSTGRES_PASSWORD "$POSTGRES_PASSWORD" "$POSTGRES_USER"
require_password MIGRATOR_DB_PASSWORD "$MIGRATOR_DB_PASSWORD" "$MIGRATOR_DB_USER"
require_password APP_DB_PASSWORD "$APP_DB_PASSWORD" "$APP_DB_USER"
require_password READONLY_DB_PASSWORD "$READONLY_DB_PASSWORD" "$READONLY_DB_USER"

if [ "$POSTGRES_PASSWORD" = "$MIGRATOR_DB_PASSWORD" ] || [ "$POSTGRES_PASSWORD" = "$APP_DB_PASSWORD" ] || [ "$POSTGRES_PASSWORD" = "$READONLY_DB_PASSWORD" ] || [ "$MIGRATOR_DB_PASSWORD" = "$APP_DB_PASSWORD" ] || [ "$MIGRATOR_DB_PASSWORD" = "$READONLY_DB_PASSWORD" ] || [ "$APP_DB_PASSWORD" = "$READONLY_DB_PASSWORD" ]; then
  fail "the four passwords must all be different"
fi

sql_file=$(mktemp /tmp/amazef-roles.XXXXXX) || fail "could not create a temporary SQL file"
chmod 0600 "$sql_file" || {
  rm -f "$sql_file"
  fail "could not restrict the temporary SQL file"
}

# Role names are fixed literals. Passwords were restricted to letters and
# digits, so they cannot close the quotes. $do$ is escaped for the shell.
cat > "$sql_file" <<EOF
DO \$do\$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = 'amazef_migrator') THEN
    CREATE ROLE amazef_migrator LOGIN PASSWORD '${MIGRATOR_DB_PASSWORD}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT CONNECTION LIMIT 5;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = 'amazef_app') THEN
    CREATE ROLE amazef_app LOGIN PASSWORD '${APP_DB_PASSWORD}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT CONNECTION LIMIT 50;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = 'amazef_readonly') THEN
    CREATE ROLE amazef_readonly LOGIN PASSWORD '${READONLY_DB_PASSWORD}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT CONNECTION LIMIT 10;
  END IF;
END
\$do\$;

ALTER ROLE amazef_migrator WITH LOGIN PASSWORD '${MIGRATOR_DB_PASSWORD}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT CONNECTION LIMIT 5;
ALTER ROLE amazef_app WITH LOGIN PASSWORD '${APP_DB_PASSWORD}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT CONNECTION LIMIT 50;
ALTER ROLE amazef_readonly WITH LOGIN PASSWORD '${READONLY_DB_PASSWORD}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT CONNECTION LIMIT 10;

-- Migration history lives here, away from the DML role.
CREATE SCHEMA IF NOT EXISTS amazef_ops;
ALTER SCHEMA amazef_ops OWNER TO amazef_migrator;
REVOKE ALL ON SCHEMA amazef_ops FROM PUBLIC;
REVOKE ALL ON SCHEMA amazef_ops FROM amazef_app;
REVOKE ALL ON SCHEMA amazef_ops FROM amazef_readonly;

REVOKE CREATE ON DATABASE amazef FROM PUBLIC;
REVOKE ALL ON DATABASE amazef FROM amazef_migrator;
REVOKE ALL ON DATABASE amazef FROM amazef_app;
REVOKE ALL ON DATABASE amazef FROM amazef_readonly;
GRANT CONNECT ON DATABASE amazef TO amazef_migrator;
GRANT CONNECT ON DATABASE amazef TO amazef_app;
GRANT CONNECT ON DATABASE amazef TO amazef_readonly;

-- Public may use the schema. It may not create objects in it.
REVOKE ALL ON SCHEMA public FROM PUBLIC;
GRANT USAGE ON SCHEMA public TO PUBLIC;
REVOKE CREATE ON SCHEMA public FROM PUBLIC;

ALTER SCHEMA public OWNER TO amazef_migrator;

REVOKE ALL ON SCHEMA public FROM amazef_app;
GRANT USAGE ON SCHEMA public TO amazef_app;
REVOKE ALL ON SCHEMA public FROM amazef_readonly;
GRANT USAGE ON SCHEMA public TO amazef_readonly;

-- Tables created later by the migrator. Re-applying replaces the grant set.
ALTER DEFAULT PRIVILEGES FOR ROLE amazef_migrator IN SCHEMA public REVOKE ALL ON TABLES FROM amazef_app;
ALTER DEFAULT PRIVILEGES FOR ROLE amazef_migrator IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO amazef_app;
ALTER DEFAULT PRIVILEGES FOR ROLE amazef_migrator IN SCHEMA public REVOKE ALL ON TABLES FROM amazef_readonly;
ALTER DEFAULT PRIVILEGES FOR ROLE amazef_migrator IN SCHEMA public GRANT SELECT ON TABLES TO amazef_readonly;
ALTER DEFAULT PRIVILEGES FOR ROLE amazef_migrator IN SCHEMA public REVOKE ALL ON SEQUENCES FROM amazef_app;
ALTER DEFAULT PRIVILEGES FOR ROLE amazef_migrator IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO amazef_app;
ALTER DEFAULT PRIVILEGES FOR ROLE amazef_migrator IN SCHEMA public REVOKE ALL ON SEQUENCES FROM amazef_readonly;
ALTER DEFAULT PRIVILEGES FOR ROLE amazef_migrator IN SCHEMA public GRANT SELECT ON SEQUENCES TO amazef_readonly;
EOF

psql -v ON_ERROR_STOP=1 \
  --username "$POSTGRES_USER" \
  --dbname "$POSTGRES_DB" \
  --file "$sql_file" && psql_status=0 || psql_status=$?
rm -f "$sql_file"
if [ "$psql_status" -ne 0 ]; then
  fail "could not create or update roles"
fi
