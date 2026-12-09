# Console Step A status

Implementation and checks completed 2026-12-06. This document describes the local code and Docker setup in this workspace, not a deployed service.

## Pages and API routes

| Route | Data / database | Identity and access |
| --- | --- | --- |
| `/` | Static marketing content; no database. | Public. |
| `/sign-up` | Signup form backed by `POST /api/auth/sign-up`; account/session data goes to `console`. Signup is hidden/disabled unless `ALLOW_SIGNUP=true`. | Public page; endpoint requires same-origin CSRF checks and flag enabled. |
| `/sign-in` | Credentials checked against `console.users`; rate limits in `console.login_rate_limits`; creates a `console.sessions` record. | Public sign-in; generic credential errors and per-IP/per-email backoff. |
| `/organization/new` | Organization is persisted to `console.organizations`, `memberships`, and `audit_log`. | Requires active session. |
| `/project/new` | Project and membership/audit data persisted to `console.projects` and console tables; no database instance is provisioned. | Requires membership in selected organization. |
| `/dashboard` | Project/org names and settings from `console`; activity and usage cards remain sample UI data. | Requires project membership; wrong/unknown project resolves as 404. |
| `/sql-editor` | SQL UI; the execution endpoint still connects to the existing `amazef` database. | Requires an admin session and project membership. Endpoint also needs local development, `ENABLE_SQL_EDITOR=true`, and CSRF. |
| `/table-editor` | Table metadata from `information_schema` in `amazef`; no row data. | Requires project membership; metadata still reflects the shared `amazef` database, not an isolated project database. |
| `GET /api/auth/csrf` | Issues a CSRF cookie/token; no DB. | Public bootstrap endpoint; mutation endpoints additionally check Origin and token. |
| `POST /api/auth/sign-up` | Creates Argon2id user, session, and audit record in `console`. | Public only when `ALLOW_SIGNUP=true`; same-origin + CSRF; minimum password length 12. |
| `POST /api/auth/sign-in` | Reads `console.users`, updates rate-limit state, creates session and audit record. | Same-origin + CSRF; generic invalid-credential response. |
| `GET /api/auth/me` | Reads session/user in `console`. | `requireUser()`; no session/invalid session returns 401. |
| `POST /api/auth/logout` | Revokes session and writes audit event in `console`. | `requireUser()` + CSRF; clears cookies. |
| `POST /api/organizations` | Creates organization, owner membership, and audit event in `console`. | `requireUser()` + CSRF. |
| `POST /api/projects` | Creates project and audit event in `console`. | `requireUser()` + CSRF + organization owner/admin check. |
| `GET /api/projects/[projectId]` | Reads project/org from `console`. | `requireProjectAccess()`; inaccessible projects return 404. |
| `GET /api/tables?projectId=…` | Reads table/column metadata from shared `amazef`. | Requires project access and local host guard. |
| `POST /api/sql` | Existing restricted SQL execution against `amazef`, using `amazef_migrator`; behavior of the SQL allowlist/execution is unchanged. | Admin session, project access, same-origin CSRF, local development host, and `ENABLE_SQL_EDITOR=true` are all required. Missing login returns 401. |

All private app pages are server-guarded. Project access is checked from project → organization → membership in the `console` database. The SQL Editor database itself remains shared until later project-isolation work.

## Accounts, sessions, and CSRF

- Passwords are hashed with Argon2id (memory cost 19,456 KiB, 2 iterations, parallelism 1); minimum length is 12 characters.
- Email addresses are normalized to lowercase and uniquely indexed. Sign-in errors do not reveal whether an email exists; unknown-email checks run a dummy Argon2id verify.
- Sessions use 32 random bytes encoded base64url. Only SHA-256 token hashes are stored. Sessions expire after 14 days and logout revokes them.
- Session cookie: `HttpOnly`, `SameSite=Lax`, `Path=/`, 14-day expiry; `Secure` is added in production. CSRF cookie is readable by the client, `SameSite=Lax`, and also `Secure` in production.
- Mutations require an Origin matching the request origin (or configured `APP_ORIGIN`) and a session-bound double-submit CSRF token. Production mutation requests fail closed if `APP_ORIGIN` is missing.
- Sign-in limits are persisted by hashed IP/email identity with a five-attempt window and increasing backoff (30 seconds through 15 minutes). Proxy deployments must replace/validate forwarded-IP headers.
- Public signup is off by default (`ALLOW_SIGNUP=false`). `npm run create-admin` prompts for the initial admin email/name and hidden password; password is not accepted as a command-line argument. The script creates only the first admin. If all `ADMIN_EMAIL`, `ADMIN_NAME`, and `ADMIN_PASSWORD` variables are set in the current PowerShell session, it uses them without prompting; otherwise it uses interactive prompts. Password is never accepted as a CLI argument or printed. `npm run check-admin` prints the admin count followed by each email and status only. `npm run reset-admin-password` uses the same all-three-variable behavior, prompts otherwise, and revokes active sessions. Clear environment values after use with `Remove-Item Env:ADMIN_EMAIL, Env:ADMIN_NAME, Env:ADMIN_PASSWORD -ErrorAction SilentlyContinue`.

## What project creation does

Organization and project metadata, membership, and audit events are now saved in the separate `console` database. Project creation does not provision a dedicated Postgres database, API, RLS policies, GitHub integration, or cloud resource. SQL/Table Editor are still connected to shared `amazef` data pending later project isolation.

## SQL Editor and SQL construction

The existing SQL endpoint accepts one `CREATE TABLE` statement in `public` under its current allowlist and executes the submitted statement as raw SQL after the allowlist check. It still connects as **`amazef_migrator`** to **`amazef`**. It is now locked behind admin session + project membership + local-development Origin/Host checks + CSRF + `ENABLE_SQL_EDITOR=true` (default false). This step did not change the query execution policy or migrator role.

No API builds a SQL statement by concatenating user-provided names/values: application values are passed as `pg` parameters. The SQL Editor intentionally sends the user-authored SQL as a statement after allowlist validation; that is execution of submitted SQL, not interpolation into an application query. Connection strings are assembled from environment credentials after URL encoding.

## Environment variable names

Names only: `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `MIGRATOR_DB_USER`, `MIGRATOR_DB_PASSWORD`, `APP_DB_USER`, `APP_DB_PASSWORD`, `READONLY_DB_USER`, `READONLY_DB_PASSWORD`, `POSTGRES_PORT`, `PGBOUNCER_BIND`, `PGBOUNCER_PORT`, `DATABASE_URL_DIRECT`, `CONSOLE_DB`, `CONSOLE_OWNER_USER`, `CONSOLE_OWNER_PASSWORD`, `CONSOLE_APP_USER`, `CONSOLE_APP_PASSWORD`, `APP_ORIGIN`, `ALLOW_SIGNUP`, `ENABLE_SQL_EDITOR`, `NODE_ENV`, `CONFIRM_PROD`, `POSTGRES_HOST_AUTH_METHOD`, `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `AUTH_TYPE`, `POOL_MODE`, `SERVER_RESET_QUERY`, `LISTEN_ADDR`, `LISTEN_PORT`, `UNIX_SOCKET_DIR`, `MAX_CLIENT_CONN`, `DEFAULT_POOL_SIZE`, `MIN_POOL_SIZE`, `RESERVE_POOL_SIZE`, `RESERVE_POOL_TIMEOUT`, `MAX_DB_CONNECTIONS`, `MAX_PREPARED_STATEMENTS`, `IDLE_TRANSACTION_TIMEOUT`, `ADMIN_USERS`, `LOG_POOLER_ERRORS`, `PGDATA`, `PGCONNECT_TIMEOUT`, `PGPASSWORD`, `SystemRoot`.

## Security review and remaining work

- The `console` database uses distinct `console_owner` (migrations/bootstrap) and restricted `console_app` (web runtime) roles. The app cannot grant itself admin; audit rows are append-only to the app role.
- The SQL Editor remains a powerful migrator path. It is disabled by default and local/admin-only, but its regex allowlist is not a PostgreSQL parser and database execution still targets the shared application DB. Keep the flag off unless deliberately testing locally.
- No email verification, password reset/recovery, MFA, invite flow, or account lockout workflow is implemented.
- Rate limiting is database-backed but relies on client IP extraction; production proxy configuration must sanitize forwarded headers. CSRF Origin checks depend on correct `APP_ORIGIN` deployment configuration.
- Projects are metadata only: no per-project database isolation, project secrets lifecycle, API/RLS provisioning, or real usage/activity telemetry yet.
- Table Editor reads schema metadata from shared `amazef`; it has no row editing API.
- Npm install reported one critical and one low dependency advisory. Review the lockfile advisory details before production; no automatic dependency upgrades were applied.

## Local Postgres and app startup (PowerShell)

From `C:\Users\Suopeer\Desktop\amazef-base` (Docker Desktop must be running):

```powershell
.\scripts\init-env.ps1       # first time; generates missing secrets and preserves existing values
npm install
npm --prefix web install

docker compose up -d
npm run console:db:setup
npm run console:migrate:up
npm run create-admin          # one-time; password is prompted with hidden input
npm run check-admin           # prints admin count, then email/status only
# If you need to change an existing admin password:
npm run reset-admin-password

Set-Location .\web
npm run dev                   # binds to 127.0.0.1 only
```

Open `http://127.0.0.1:3000/sign-in`. Public signup remains disabled. After code changes, run `npm run test:auth` from the repository root. Use `docker compose down` to stop local services; avoid `docker compose down -v` because it deletes the database volume.




