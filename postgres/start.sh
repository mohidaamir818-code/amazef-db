#!/bin/sh
# Idempotent Postgres startup.
# First boot: the official entrypoint creates the cluster and runs
# docker-entrypoint-initdb.d, including the application role script.
# Later boots: that directory is skipped, so this wrapper applies the role
# script itself before handing off. Re-running it only resets the same role.
#
# exec at the end matters. Docker stop must reach postgres as PID 1 so it can
# checkpoint instead of being killed mid-write.

set -eu

PGDATA="${PGDATA:-/var/lib/postgresql/data}"

if [ -s "$PGDATA/PG_VERSION" ]; then
  # Socket only. Nothing on the docker network can connect while the role
  # password is being updated.
  gosu postgres pg_ctl -D "$PGDATA" \
    -o "-c listen_addresses='' -c password_encryption=scram-sha-256" \
    -w start
  if ! gosu postgres sh /docker-entrypoint-initdb.d/01-app-role.sh; then
    gosu postgres pg_ctl -D "$PGDATA" -m fast -w stop || true
    exit 1
  fi
  gosu postgres pg_ctl -D "$PGDATA" -m fast -w stop
fi

exec /usr/local/bin/docker-entrypoint.sh "$@"
