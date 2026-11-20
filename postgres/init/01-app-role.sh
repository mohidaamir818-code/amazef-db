#!/bin/sh
# Idempotent application role for Amazef.
# Creates the app role when it is missing, then resets its password and
# privileges so a second run ends in the same place.
#
# The official Postgres image sources this file when the executable bit is
# missing. Do not call `exit 0` here: a sourced exit would stop the entrypoint
# before the server stays up. `exit 1` is only for refusal.
#
# The password is written to a mode-0600 file and passed to psql with -f.
# It is not placed on the psql command line, which `docker top` would show.

fail() {
  echo "app-role init: $1" >&2
  exit 1
}

if [ -z "${APP_DB_USER:-}" ] || [ -z "${APP_DB_PASSWORD:-}" ] || [ -z "${POSTGRES_USER:-}" ] || [ -z "${POSTGRES_PASSWORD:-}" ] || [ -z "${POSTGRES_DB:-}" ]; then
  fail "database user, database name, and both passwords must be set"
fi

if [ "$APP_DB_USER" = "$POSTGRES_USER" ]; then
  fail "APP_DB_USER and POSTGRES_USER must be different roles"
fi

# Globs, not regex. The first case rejects any character outside the set.
case "$APP_DB_USER" in
  *[!a-z0-9_]*) fail "APP_DB_USER must be a lowercase identifier" ;;
esac
case "$APP_DB_USER" in
  [a-z_]*) ;;
  *) fail "APP_DB_USER must start with a letter or underscore" ;;
esac
case "$POSTGRES_DB" in
  *[!a-z0-9_]*) fail "POSTGRES_DB must be a lowercase identifier" ;;
esac
case "$POSTGRES_DB" in
  [a-z_]*) ;;
  *) fail "POSTGRES_DB must start with a letter or underscore" ;;
esac

app_user_len=${#APP_DB_USER}
db_name_len=${#POSTGRES_DB}
app_pw_len=${#APP_DB_PASSWORD}
admin_pw_len=${#POSTGRES_PASSWORD}
if [ "$app_user_len" -lt 2 ] || [ "$app_user_len" -gt 63 ]; then
  fail "APP_DB_USER length must be 2 to 63"
fi
if [ "$db_name_len" -lt 2 ] || [ "$db_name_len" -gt 63 ]; then
  fail "POSTGRES_DB length must be 2 to 63"
fi
# Letters and digits only. The PgBouncer image writes the app password into
# userlist.txt with double quotes and does not escape them. A quote, space,
# or backslash would break that line or add another user. The same limit keeps
# the SQL written below inside one quoted literal.
if [ "$app_pw_len" -lt 32 ] || [ "$app_pw_len" -gt 128 ]; then
  fail "APP_DB_PASSWORD must be 32 to 128 characters"
fi
if [ "$admin_pw_len" -lt 32 ] || [ "$admin_pw_len" -gt 128 ]; then
  fail "POSTGRES_PASSWORD must be 32 to 128 characters"
fi
case "$APP_DB_PASSWORD" in
  *[!A-Za-z0-9]*) fail "APP_DB_PASSWORD must contain only letters and digits" ;;
esac
case "$POSTGRES_PASSWORD" in
  *[!A-Za-z0-9]*) fail "POSTGRES_PASSWORD must contain only letters and digits" ;;
esac
if [ "$APP_DB_PASSWORD" = "$POSTGRES_PASSWORD" ]; then
  fail "APP_DB_PASSWORD and POSTGRES_PASSWORD must differ"
fi
if [ "$APP_DB_PASSWORD" = "$APP_DB_USER" ] || [ "$POSTGRES_PASSWORD" = "$POSTGRES_USER" ]; then
  fail "a password must not equal its user name"
fi

sql_file=$(mktemp /tmp/amazef-role.XXXXXX) || fail "could not create a temporary SQL file"
chmod 0600 "$sql_file" || {
  rm -f "$sql_file"
  fail "could not restrict the temporary SQL file"
}

# $do$ is escaped so the shell does not expand it. The password and role names
# were restricted above, so they cannot close the quotes or run a command.
cat > "$sql_file" <<EOF
DO \$do\$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = '${APP_DB_USER}') THEN
    CREATE ROLE "${APP_DB_USER}" LOGIN PASSWORD '${APP_DB_PASSWORD}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT CONNECTION LIMIT 50;
  END IF;
END
\$do\$;

ALTER ROLE "${APP_DB_USER}" WITH LOGIN PASSWORD '${APP_DB_PASSWORD}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT CONNECTION LIMIT 50;
REVOKE ALL ON DATABASE "${POSTGRES_DB}" FROM "${APP_DB_USER}";
GRANT CONNECT ON DATABASE "${POSTGRES_DB}" TO "${APP_DB_USER}";
REVOKE ALL ON SCHEMA public FROM "${APP_DB_USER}";
GRANT USAGE, CREATE ON SCHEMA public TO "${APP_DB_USER}";
EOF

# `set -e` in the official entrypoint does not abort an AND/OR list, so a
# failed psql still reaches the rm below.
psql -v ON_ERROR_STOP=1 \
  --username "$POSTGRES_USER" \
  --dbname "$POSTGRES_DB" \
  --file "$sql_file" && psql_status=0 || psql_status=$?
rm -f "$sql_file"
if [ "$psql_status" -ne 0 ]; then
  fail "could not create or update the application role"
fi
