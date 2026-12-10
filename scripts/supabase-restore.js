import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const backupDir = path.join(root, 'backups', 'rehearsal');
const reportFile = path.join(backupDir, 'restore-errors.log');
const image = 'postgres:17.12';
const targetDb = 'amazef_rehearsal';
const migrator = 'amazef_migrator';
const envFile = path.join(root, '.env');

function fail(message) {
  console.error(message);
  process.exit(1);
}

function loadEnv() {
  if (!fs.existsSync(envFile)) fail('.env is missing.');
  const values = {};
  for (const raw of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const splitAt = line.indexOf('=');
    if (splitAt < 1) continue;
    const key = line.slice(0, splitAt).trim();
    let value = line.slice(splitAt + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    values[key] = value;
  }
  return values;
}

const env = loadEnv();
for (const name of ['MIGRATOR_DB_USER', 'MIGRATOR_DB_PASSWORD']) {
  if (!env[name]) fail(`${name} is missing or empty in .env.`);
}
if (env.MIGRATOR_DB_USER !== migrator) fail('MIGRATOR_DB_USER must be amazef_migrator.');

function redact(text) {
  let output = String(text ?? '');
  for (const name of ['POSTGRES_PASSWORD', 'MIGRATOR_DB_PASSWORD']) {
    const secret = env[name];
    if (secret) output = output.replaceAll(secret, '[password redacted]');
  }
  return output.replace(/postgres(?:ql)?:\/\/[^\s"'<>]+/gi, '[connection URL redacted]');
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: root,
    env: options.env ?? process.env,
    input: options.input,
    encoding: 'utf8',
    windowsHide: true,
    maxBuffer: 32 * 1024 * 1024,
  });
  if (result.error) return { status: result.status ?? 1, stdout: result.stdout ?? '', stderr: `${result.stderr ?? ''}${result.error.message}` };
  return { status: result.status ?? 1, stdout: result.stdout ?? '', stderr: result.stderr ?? '' };
}

function requireSuccess(result, label) {
  if (result.status !== 0) {
    const diagnostic = redact(`${result.stderr}\n${result.stdout}`).trim();
    fail(`${label} failed${diagnostic ? `:\n${diagnostic}` : '.'}`);
  }
  return result.stdout.trim();
}

function localAdmin(sql) {
  const payload = [
    'set -eu',
    'psql -X -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d postgres <<\'SQL\'',
    sql,
    'SQL',
  ].join('\n');
  const result = run('docker', ['compose', 'exec', '-T', '-i', 'postgres', 'sh', '-s'], { input: payload });
  return requireSuccess(result, 'Local Postgres administration');
}

function localTarget(sql) {
  const payload = [
    'set -eu',
    `psql -X -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d ${targetDb} -At -F '|' <<'SQL'`,
    sql,
    'SQL',
  ].join('\n');
  const result = run('docker', ['compose', 'exec', '-T', '-i', 'postgres', 'sh', '-s'], { input: payload });
  return requireSuccess(result, 'Local rehearsal database query');
}

const roleSetupSql = `
SELECT 'CREATE ROLE anon NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOREPLICATION NOBYPASSRLS PASSWORD NULL'
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') \\gexec
SELECT 'CREATE ROLE authenticated NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOREPLICATION NOBYPASSRLS PASSWORD NULL'
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') \\gexec
SELECT 'CREATE ROLE service_role NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOREPLICATION BYPASSRLS PASSWORD NULL'
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'service_role') \\gexec
SELECT 'CREATE ROLE authenticator LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOREPLICATION NOBYPASSRLS PASSWORD NULL'
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticator') \\gexec
ALTER ROLE anon NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOREPLICATION NOBYPASSRLS PASSWORD NULL;
ALTER ROLE authenticated NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOREPLICATION NOBYPASSRLS PASSWORD NULL;
ALTER ROLE service_role NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOREPLICATION BYPASSRLS PASSWORD NULL;
ALTER ROLE authenticator LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOREPLICATION NOBYPASSRLS PASSWORD NULL;
REVOKE anon, authenticated, service_role FROM authenticator;
`;

localAdmin(roleSetupSql);

const existingOwner = run('docker', ['compose', 'exec', '-T', 'postgres', 'sh', '-c', `psql -X -U "$POSTGRES_USER" -d postgres -At -c "SELECT pg_get_userbyid(datdba) FROM pg_database WHERE datname = '${targetDb}'"`]);
const owner = requireSuccess(existingOwner, 'Checking the rehearsal database').trim();
if (owner && owner !== migrator) fail(`${targetDb} exists but is not owned by ${migrator}; refusing to replace it.`);
if (owner) {
  console.log(`Resetting existing local ${targetDb} database owned by ${migrator}.`);
  const dropSql = `DROP DATABASE ${targetDb} WITH (FORCE);`;
  const result = run('docker', ['compose', 'exec', '-T', '-i', 'postgres', 'sh', '-s'], {
    input: `set -eu\npsql -X -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d postgres -c '${dropSql}'\n`,
  });
  requireSuccess(result, `Dropping local ${targetDb}`);
}
requireSuccess(run('docker', ['compose', 'exec', '-T', 'postgres', 'sh', '-c', `psql -X -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d postgres -c "CREATE DATABASE ${targetDb} OWNER ${migrator}"`]), `Creating local ${targetDb}`);

const prepSql = `
ALTER SCHEMA public OWNER TO ${migrator};
CREATE SCHEMA extensions AUTHORIZATION ${migrator};
CREATE EXTENSION pg_trgm WITH SCHEMA public;
CREATE EXTENSION pgcrypto WITH SCHEMA extensions;
CREATE EXTENSION "uuid-ossp" WITH SCHEMA extensions;
CREATE SCHEMA auth AUTHORIZATION ${migrator};
CREATE FUNCTION auth.uid() RETURNS uuid
  LANGUAGE sql STABLE
  AS $$ SELECT NULLIF(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
ALTER FUNCTION auth.uid() OWNER TO ${migrator};
REVOKE ALL ON DATABASE ${targetDb} FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON SCHEMA public FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON SCHEMA extensions FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON SCHEMA auth FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA public FROM PUBLIC, anon, authenticated, service_role;
GRANT ALL ON SCHEMA public TO ${migrator};
`;
const prepPayload = `set -eu\npsql -X -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d ${targetDb} <<'SQL'\n${prepSql}\nSQL\n`;
requireSuccess(run('docker', ['compose', 'exec', '-T', '-i', 'postgres', 'sh', '-s'], { input: prepPayload }), 'Preparing local rehearsal database');

const grantSummarySql = `
WITH acl_items AS (
  SELECT 'database'::text AS object_type, d.datname::text AS object_name, a.grantee, a.privilege_type
  FROM pg_database d CROSS JOIN LATERAL aclexplode(COALESCE(d.datacl, acldefault('d', d.datdba))) a
  WHERE d.datname = '${targetDb}'
  UNION ALL
  SELECT 'schema', n.nspname, a.grantee, a.privilege_type
  FROM pg_namespace n CROSS JOIN LATERAL aclexplode(COALESCE(n.nspacl, acldefault('n', n.nspowner))) a
  WHERE n.nspname IN ('public', 'extensions', 'auth')
  UNION ALL
  SELECT CASE WHEN c.relkind = 'S' THEN 'sequence' ELSE 'table' END, n.nspname || '.' || c.relname, a.grantee, a.privilege_type
  FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
  CROSS JOIN LATERAL aclexplode(COALESCE(c.relacl, acldefault('r', c.relowner))) a
  WHERE n.nspname = 'public' AND c.relkind IN ('r','p','v','m','S')
  UNION ALL
  SELECT 'function', n.nspname || '.' || p.proname, a.grantee, a.privilege_type
  FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
  CROSS JOIN LATERAL aclexplode(COALESCE(p.proacl, acldefault('f', p.proowner))) a
  WHERE n.nspname = 'public'
)
SELECT COALESCE(r.rolname, 'PUBLIC') || '|' || i.object_type || '|' || i.privilege_type || '|' || count(*)::text
FROM acl_items i LEFT JOIN pg_roles r ON r.oid = i.grantee
WHERE i.grantee = 0 OR r.rolname IN ('anon','authenticated','service_role','amazef_migrator')
GROUP BY COALESCE(r.rolname, 'PUBLIC'), i.object_type, i.privilege_type
ORDER BY 1;
`;

console.log('Grant summary before restore (grantee | object type | privilege | object count):');
const grantsBefore = localTarget(grantSummarySql);
console.log(grantsBefore || '(no grants to the listed roles or PUBLIC)');

const dumpFile = fs.readdirSync(backupDir)
  .filter((name) => /^supabase-public-\d{8}T\d{9}Z\.dump$/.test(name))
  .map((name) => ({ name, mtime: fs.statSync(path.join(backupDir, name)).mtimeMs }))
  .sort((a, b) => b.mtime - a.mtime)[0]?.name;
if (!dumpFile) fail('No custom-format public-schema dump was found in backups/rehearsal/.');
const dumpTimestamp = dumpFile.slice('supabase-public-'.length, -'.dump'.length);
const schemaFile = `supabase-public-schema-${dumpTimestamp}.sql`;
if (!fs.existsSync(path.join(backupDir, schemaFile))) fail(`Matching schema-only review file is missing for ${dumpFile}.`);
const backupMount = backupDir.replaceAll('\\', '/');

const networkResult = run('docker', ['inspect', '--format', '{{range $name, $network := .NetworkSettings.Networks}}{{println $name}}{{end}}', 'amazef-postgres']);
const networks = requireSuccess(networkResult, 'Finding the local Postgres network').split(/\r?\n/).filter(Boolean);
if (networks.length !== 1) fail('Expected amazef-postgres to be attached to exactly one Compose network.');
const network = networks[0];

function runClient(args, { password = false } = {}) {
  const dockerArgs = [
    'run', '--rm', '--network', network,
    ...(password ? ['--env', 'PGPASSWORD'] : []),
    '--mount', `type=bind,source=${backupMount},target=/rehearsal`,
    image, ...args,
  ];
  return run('docker', dockerArgs, {
    env: password ? { ...process.env, PGPASSWORD: env.MIGRATOR_DB_PASSWORD } : process.env,
  });
}

const tocResult = runClient(['pg_restore', '--list', `/rehearsal/${dumpFile}`]);
const toc = requireSuccess(tocResult, 'Reading the local dump archive table of contents').split(/\r?\n/);
const schemaEntries = toc.map((line) => line.match(/^\s*\d+;\s+\d+\s+\d+\s+SCHEMA\s+-\s+(\S+)/)).filter(Boolean).map((match) => match[1]);
if (schemaEntries.length !== 1 || schemaEntries[0] !== 'public') {
  fail(`Dump archive schema check failed; found schema entries: ${schemaEntries.join(', ') || '(none)'}.`);
}
const restoreListName = `.restore-toc-${dumpTimestamp}.list`;
const restoreListPath = path.join(backupDir, restoreListName);
const filteredToc = toc.filter((line) => !/^\s*\d+;\s+\d+\s+\d+\s+SCHEMA\s+-\s+public(?:\s|$)/.test(line));
fs.writeFileSync(restoreListPath, `${filteredToc.join('\n')}\n`, { flag: 'wx' });

const restoreResult = runClient([
  'pg_restore', '--no-password', '--no-owner', '--no-acl', '--schema=public',
  '--use-list', `/rehearsal/${restoreListName}`,
  '--host=postgres', '--port=5432', `--username=${migrator}`, `--dbname=${targetDb}`,
  `/rehearsal/${dumpFile}`,
], { password: true });
fs.rmSync(restoreListPath, { force: true });
const restoreStderr = redact(restoreResult.stderr).trim();
fs.writeFileSync(reportFile, restoreStderr ? `${restoreStderr}\n` : 'No pg_restore errors or diagnostics reported.\n', { flag: 'w' });
if (restoreStderr) {
  console.log('Complete pg_restore stderr output (all lines, unfiltered except password/URL redaction):');
  console.log(restoreStderr);
} else {
  console.log('pg_restore reported no errors.');
}
console.log(`Full restore stderr saved to ${path.relative(root, reportFile)}.`);

const finalGrantSql = `
REVOKE ALL ON DATABASE ${targetDb} FROM PUBLIC, anon, authenticated, service_role;
GRANT CONNECT ON DATABASE ${targetDb} TO service_role;
REVOKE ALL ON SCHEMA public FROM PUBLIC, anon, authenticated, service_role;
GRANT USAGE ON SCHEMA public TO service_role;
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC, anon, authenticated;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM PUBLIC, anon, authenticated;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA public FROM PUBLIC, anon, authenticated;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL FUNCTIONS IN SCHEMA public TO service_role;
`;
const finalPayload = `set -eu\npsql -X -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d ${targetDb} <<'SQL'\n${finalGrantSql}\nSQL\n`;
requireSuccess(run('docker', ['compose', 'exec', '-T', '-i', 'postgres', 'sh', '-s'], { input: finalPayload }), 'Applying rehearsal grants');

console.log('Grant summary after restore (grantee | object type | privilege | object count):');
const grantsAfter = localTarget(grantSummarySql);
console.log(grantsAfter || '(no grants to the listed roles or PUBLIC)');

const roleStateSql = `SELECT rolname || '|' || rolcanlogin::text || '|' || rolbypassrls::text FROM pg_roles WHERE rolname IN ('anon','authenticated','service_role','authenticator') ORDER BY rolname;`;
const rolePayload = `set -eu\npsql -X -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d postgres -At -F '|' -c "${roleStateSql}"\n`;
const roles = requireSuccess(run('docker', ['compose', 'exec', '-T', 'postgres', 'sh', '-c', rolePayload]), 'Checking local rehearsal role attributes');
console.log('Role login/BYPASSRLS state (role | LOGIN | BYPASSRLS):');
console.log(roles);
if (!roles.includes('anon|false|false') || !roles.includes('authenticated|false|false') || !roles.includes('service_role|false|true') || !roles.includes('authenticator|true|false')) {
  fail('The rehearsal roles do not have the required login and BYPASSRLS attributes.');
}

const verifySql = `
SELECT 'database|' || pg_get_userbyid(datdba) FROM pg_database WHERE datname = '${targetDb}';
SELECT 'extensions|' || string_agg(extname || ':' || nspname, ',' ORDER BY extname) FROM pg_extension e JOIN pg_namespace n ON n.oid = e.extnamespace WHERE extname IN ('pg_trgm','pgcrypto','uuid-ossp');
SELECT 'auth_uid|' || COALESCE(auth.uid()::text, 'NULL');
BEGIN;
SET LOCAL request.jwt.claim.sub = '00000000-0000-4000-8000-000000000000';
SELECT 'auth_uid_claim|' || auth.uid()::text;
ROLLBACK;
`;
const verify = localTarget(verifySql);
console.log('Rehearsal checks:');
console.log(verify);

console.log('Cron job from the existing report: job 1, schedule 15 3 * * *, database postgres, role postgres, active.');
console.log('Public schema evidence maps its command to cleanup_expired_otp_and_mcp_auth_codes(), which deletes expired OTP and MCP authorization codes.');
console.log('No pg_cron extension was installed and no cron job was run.');
console.log(`Restore result: ${restoreResult.status === 0 ? 'success' : `completed with exit code ${restoreResult.status}; inspect ${path.relative(root, reportFile)} for every error`}.`);
