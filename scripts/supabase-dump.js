import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDir = path.join(root, 'backups', 'rehearsal');
const image = 'postgres:17.12';

function fail(message) {
  console.error(message);
  process.exit(1);
}

function readEnvFile() {
  const file = path.join(root, '.env');
  if (!fs.existsSync(file)) fail('.env is missing. Set SUPABASE_DB_URL there before running this dump.');
  const values = {};
  for (const rawLine of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const separator = line.indexOf('=');
    if (separator < 1) continue;
    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    values[key] = value;
  }
  return values;
}

function connectionEnvironment(connectionString) {
  let parsed;
  try {
    parsed = new URL(connectionString);
  } catch {
    fail('SUPABASE_DB_URL is not a valid PostgreSQL URL.');
  }
  if (!['postgres:', 'postgresql:'].includes(parsed.protocol) || !parsed.hostname || !parsed.username || !parsed.password || !parsed.pathname || parsed.pathname === '/') {
    fail('SUPABASE_DB_URL must include a PostgreSQL host, database, user, and password.');
  }

  const allowedParameters = new Set(['sslmode', 'application_name', 'options', 'connect_timeout']);
  for (const key of parsed.searchParams.keys()) {
    if (!allowedParameters.has(key)) fail(`Unsupported connection parameter in SUPABASE_DB_URL: ${key}`);
  }

  const sslMode = parsed.searchParams.get('sslmode') || 'require';
  if (!['require', 'verify-ca', 'verify-full'].includes(sslMode)) {
    fail('SUPABASE_DB_URL must require TLS (sslmode=require, verify-ca, or verify-full).');
  }
  const host = parsed.hostname.replace(/^\[|\]$/g, '');
  const env = {
    PGHOST: host,
    PGPORT: parsed.port || '5432',
    PGUSER: decodeURIComponent(parsed.username),
    PGPASSWORD: decodeURIComponent(parsed.password),
    PGDATABASE: decodeURIComponent(parsed.pathname.slice(1)),
    PGSSLMODE: sslMode,
  };
  const pgParameters = [
    ['application_name', 'PGAPPNAME'],
    ['options', 'PGOPTIONS'],
    ['connect_timeout', 'PGCONNECT_TIMEOUT'],
  ];
  for (const [urlName, envName] of pgParameters) {
    const value = parsed.searchParams.get(urlName);
    if (value !== null) env[envName] = value;
  }
  return env;
}

function runDump(connectionEnv, args, label) {
  const mountSource = outputDir.replaceAll('\\', '/');
  const dockerArgs = [
    'run', '--rm',
    '--env', 'PGHOST', '--env', 'PGPORT', '--env', 'PGUSER', '--env', 'PGPASSWORD',
    '--env', 'PGDATABASE', '--env', 'PGSSLMODE', '--env', 'PGAPPNAME', '--env', 'PGOPTIONS', '--env', 'PGCONNECT_TIMEOUT',
    '--mount', `type=bind,source=${mountSource},target=/rehearsal`,
    image, 'pg_dump', '--no-password', '--no-owner', '--no-acl', '--schema=public', ...args,
  ];
  const result = spawnSync('docker', dockerArgs, {
    cwd: root,
    env: { ...process.env, ...connectionEnv },
    encoding: 'utf8',
    windowsHide: true,
    maxBuffer: 16 * 1024 * 1024,
  });
  if (result.error || result.status !== 0) {
    const diagnostic = `${result.stderr || ''}\n${result.error?.message || ''}`
      .replaceAll(connectionEnv.PGPASSWORD, '[password redacted]')
      .replace(/postgres(?:ql)?:\/\/[^\s"'<>]+/gi, '[connection URL redacted]')
      .trim();
    fail(`${label} failed${diagnostic ? `: ${diagnostic}` : '.'}`);
  }
}

const envValues = readEnvFile();
if (!envValues.SUPABASE_DB_URL) fail('SUPABASE_DB_URL is missing or empty in .env.');
const connectionEnv = connectionEnvironment(envValues.SUPABASE_DB_URL);
fs.mkdirSync(outputDir, { recursive: true });

const timestamp = new Date().toISOString().replaceAll(':', '').replaceAll('-', '').replaceAll('.', '');
const customName = `supabase-public-${timestamp}.dump`;
const schemaName = `supabase-public-schema-${timestamp}.sql`;
const temporaryCustom = `${customName}.partial`;
const temporarySchema = `${schemaName}.partial`;
const finalPaths = [customName, schemaName].map((name) => path.join(outputDir, name));
const temporaryPaths = [temporaryCustom, temporarySchema].map((name) => path.join(outputDir, name));
if ([...finalPaths, ...temporaryPaths].some((file) => fs.existsSync(file))) {
  fail('A rehearsal output path already exists; refusing to overwrite it.');
}

console.log('WARNING: the public-schema dump contains database data, including personal data. Keep these gitignored files private.');
try {
  runDump(connectionEnv, ['--format=custom', '--file', `/rehearsal/${temporaryCustom}`], 'Public schema and data dump');
  runDump(connectionEnv, ['--schema-only', '--format=plain', '--file', `/rehearsal/${temporarySchema}`], 'Public schema-only review dump');
  const customHeader = Buffer.alloc(5);
  const customFd = fs.openSync(temporaryPaths[0], 'r');
  try { fs.readSync(customFd, customHeader, 0, customHeader.length, 0); }
  finally { fs.closeSync(customFd); }
  if (customHeader.toString('ascii') !== 'PGDMP' || fs.statSync(temporaryPaths[1]).size === 0) {
    fail('The dump output failed its local file checks; refusing to publish partial outputs.');
  }
  fs.renameSync(temporaryPaths[0], finalPaths[0]);
  fs.renameSync(temporaryPaths[1], finalPaths[1]);
} catch (error) {
  for (const file of temporaryPaths) {
    try { fs.rmSync(file, { force: true }); } catch { /* Preserve the original failure. */ }
  }
  throw error;
}

for (const file of finalPaths) {
  const size = fs.statSync(file).size;
  console.log(`${path.relative(root, file)} (${size} bytes)`);
}
