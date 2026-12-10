// Runs node-pg-migrate as amazef_migrator, straight to Postgres.
// PgBouncer is transaction-pooled and must not run DDL. The URL is built from
// .env when DATABASE_URL_DIRECT is empty, and it is never printed.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { Migration, runner } from 'node-pg-migrate';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const migrationsDir = path.join(root, 'migrations');

function fail(message) {
  console.error(message);
  process.exit(1);
}

function loadEnv(file) {
  const env = {};
  const text = fs.readFileSync(file, 'utf8');
  for (const line of text.split('\n')) {
    const trimmed = line.trim();
    if (trimmed.length === 0 || trimmed.startsWith('#')) {
      continue;
    }
    const splitAt = trimmed.indexOf('=');
    if (splitAt < 1) {
      fail('.env has a line without KEY=VALUE.');
    }
    env[trimmed.slice(0, splitAt).trim()] = trimmed.slice(splitAt + 1).trim();
  }
  return env;
}

function assertPassword(name, value) {
  if (!/^[A-Za-z0-9]{32,128}$/.test(value || '')) {
    fail(`${name} must be 32 to 128 letters and digits.`);
  }
}

const envFile = path.join(root, '.env');
if (!fs.existsSync(envFile)) {
  fail('.env is missing. Run scripts/init-env.ps1 first.');
}
const env = loadEnv(envFile);

for (const key of [
  'MIGRATOR_DB_USER',
  'MIGRATOR_DB_PASSWORD',
  'POSTGRES_DB',
  'POSTGRES_PORT',
  'PGBOUNCER_PORT',
]) {
  if (!env[key]) {
    fail(`${key} is missing or empty in .env.`);
  }
}
if (env.MIGRATOR_DB_USER !== 'amazef_migrator' || env.POSTGRES_DB !== 'amazef') {
  fail('Migrations must use amazef_migrator and the amazef database.');
}
assertPassword('MIGRATOR_DB_PASSWORD', env.MIGRATOR_DB_PASSWORD);

let directUrl = env.DATABASE_URL_DIRECT || '';
if (!directUrl) {
  const user = encodeURIComponent(env.MIGRATOR_DB_USER);
  const password = encodeURIComponent(env.MIGRATOR_DB_PASSWORD);
  const database = encodeURIComponent(env.POSTGRES_DB);
  directUrl = `postgres://${user}:${password}@127.0.0.1:${env.POSTGRES_PORT}/${database}`;
}

let parsed;
try {
  parsed = new URL(directUrl);
} catch {
  fail('DATABASE_URL_DIRECT is not a valid URL.');
}

const host = parsed.hostname.replace(/^\[|\]$/g, '');
const local = host === '127.0.0.1' || host === 'localhost' || host === '::1';
if (!local && process.env.CONFIRM_PROD !== 'yes') {
  fail('Refusing to migrate: host is not localhost. Set CONFIRM_PROD=yes to override.');
}
if (!parsed.port) {
  fail('DATABASE_URL_DIRECT must include the Postgres port.');
}
if (parsed.port === env.PGBOUNCER_PORT) {
  fail('Refusing to migrate through PgBouncer. DATABASE_URL_DIRECT must use the Postgres port.');
}
if (parsed.port !== env.POSTGRES_PORT) {
  fail('DATABASE_URL_DIRECT port does not match POSTGRES_PORT.');
}
if (decodeURIComponent(parsed.username) !== 'amazef_migrator') {
  fail('DATABASE_URL_DIRECT must log in as amazef_migrator.');
}
if (host === 'pgbouncer') {
  fail('Refusing to migrate through PgBouncer.');
}

function redact(value) {
  let text = String(value instanceof Error ? value.stack || value.message : value);
  text = text.split(env.MIGRATOR_DB_PASSWORD).join('[redacted]');
  text = text.split(directUrl).join('[redacted-url]');
  return text;
}

function log(message) {
  process.stdout.write(`${redact(message)}\n`);
}

const logger = {
  debug: log,
  info: log,
  warn: log,
  error: (message) => {
    process.stderr.write(`${redact(message)}\n`);
  },
};

const action = process.argv[2];

async function runDirection(direction, count, file, directory = migrationsDir) {
  const ran = await runner({
    databaseUrl: directUrl,
    dir: directory,
    direction,
    count,
    file,
    migrationsTable: 'pgmigrations',
    migrationsSchema: 'amazef_ops',
    schema: 'public',
    createSchema: false,
    createMigrationsSchema: false,
    singleTransaction: true,
    checkOrder: true,
    verbose: false,
    logger,
  });
  const names = (ran || []).map((item) => item.name);
  log(names.length === 0 ? 'No migrations ran.' : names.join('\n'));
  log('Migrations complete.');
}

async function rollbackArchivedMigration(name) {
  if (!/^\d{14}_[a-z0-9-]+$/.test(name)) {
    fail('migrate:down-archived needs an archived migration name without the .sql suffix.');
  }
  const archivedFile = path.join(root, 'archive', 'migrations', `${name}.sql`);
  if (!fs.existsSync(archivedFile)) fail('The requested archived migration file does not exist.');

  const temporaryDir = fs.mkdtempSync(path.join(os.tmpdir(), 'amazef-migration-rollback-'));
  try {
    for (const entry of fs.readdirSync(migrationsDir, { withFileTypes: true })) {
      if (entry.isFile() && entry.name.endsWith('.sql')) {
        fs.copyFileSync(path.join(migrationsDir, entry.name), path.join(temporaryDir, entry.name));
      }
    }
    fs.copyFileSync(archivedFile, path.join(temporaryDir, `${name}.sql`));
    await runDirection('down', 1, name, temporaryDir);
  } finally {
    fs.rmSync(temporaryDir, { recursive: true, force: true });
  }
}

async function showStatus() {
  const client = new pg.Client({ connectionString: directUrl });
  await client.connect();
  try {
    const files = fs.readdirSync(migrationsDir).filter((name) => name.endsWith('.sql')).sort();
    const rel = await client.query("SELECT to_regclass('amazef_ops.pgmigrations') AS rel");
    let applied = [];
    if (rel.rows[0].rel) {
      const rows = await client.query('SELECT name FROM amazef_ops.pgmigrations ORDER BY name');
      applied = rows.rows.map((row) => row.name);
    }
    const appliedSet = new Set(applied);
    const pending = files.filter((name) => {
      const stem = name.replace(/\.sql$/, '');
      return !appliedSet.has(name) && !appliedSet.has(stem);
    });
    log('applied');
    log(applied.length === 0 ? '(none)' : applied.join('\n'));
    log('pending');
    log(pending.length === 0 ? '(none)' : pending.join('\n'));
  } finally {
    await client.end();
  }
}

try {
  if (action === 'create') {
    const name = process.argv[3] || '';
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
      fail('migrate:create needs a name of lowercase letters, digits, and dashes.');
    }
    const created = await Migration.create(name, migrationsDir, {
      language: 'sql',
      filenameFormat: 'timestamp',
    });
    log(`Created migration -- ${created}`);
  } else if (action === 'up') {
    await runDirection('up', Number.POSITIVE_INFINITY);
  } else if (action === 'down') {
    const rawCount = process.argv[3];
    let count = 1;
    if (rawCount !== undefined) {
      count = Number(rawCount);
      if (!Number.isSafeInteger(count) || count < 1) {
        fail('migrate:down count must be a positive integer.');
      }
    }
    await runDirection('down', count);
  } else if (action === 'down-archived') {
    await rollbackArchivedMigration(process.argv[3] || '');
  } else if (action === 'status') {
    await showStatus();
  } else {
    fail('Usage: node scripts/migrate.js up|down [count]|down-archived <name>|status|create <name>');
  }
} catch (error) {
  console.error(redact(error));
  process.exit(1);
}
