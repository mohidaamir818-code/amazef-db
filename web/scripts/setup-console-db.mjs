import fs from "node:fs";
import path from "node:path";
import pg from "pg";

const { Client } = pg;
const root = path.resolve(import.meta.dirname, "..", "..");
const env = readEnv(path.join(root, ".env"));

function readEnv(file) {
  const values = {};
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const index = trimmed.indexOf("=");
    if (index > 0) values[trimmed.slice(0, index).trim()] = trimmed.slice(index + 1).trim();
  }
  return values;
}

function need(name) {
  if (!env[name]) throw new Error(`${name} is missing from .env. Run scripts/init-env.ps1.`);
  return env[name];
}

function assertSecret(name, value, username) {
  if (!/^[A-Za-z0-9]{32,128}$/.test(value) || value === username) {
    throw new Error(`${name} must be 32 to 128 unique letters and digits.`);
  }
}

const dbName = need("CONSOLE_DB");
const owner = need("CONSOLE_OWNER_USER");
const app = need("CONSOLE_APP_USER");
const ownerPassword = need("CONSOLE_OWNER_PASSWORD");
const appPassword = need("CONSOLE_APP_PASSWORD");
if (dbName !== "console" || owner !== "console_owner" || app !== "console_app") {
  throw new Error("Console database and role names must be console, console_owner, and console_app.");
}
assertSecret("CONSOLE_OWNER_PASSWORD", ownerPassword, owner);
assertSecret("CONSOLE_APP_PASSWORD", appPassword, app);
if (ownerPassword === appPassword) throw new Error("Console role passwords must be different.");

const adminUser = need("POSTGRES_USER");
const adminPassword = need("POSTGRES_PASSWORD");
const mainDb = need("POSTGRES_DB");
const port = Number(need("POSTGRES_PORT"));
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("POSTGRES_PORT is invalid.");

const client = new Client({
  host: "127.0.0.1",
  port,
  database: mainDb,
  user: adminUser,
  password: adminPassword,
  connectionTimeoutMillis: 5000,
});

try {
  await client.connect();
  await client.query(`DO $bootstrap$
  BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = '${owner}') THEN
      CREATE ROLE ${owner} LOGIN PASSWORD '${ownerPassword}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT CONNECTION LIMIT 5;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = '${app}') THEN
      CREATE ROLE ${app} LOGIN PASSWORD '${appPassword}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT CONNECTION LIMIT 50;
    END IF;
  END
  $bootstrap$`);
  await client.query(`ALTER ROLE ${owner} WITH LOGIN PASSWORD '${ownerPassword}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT CONNECTION LIMIT 5`);
  await client.query(`ALTER ROLE ${app} WITH LOGIN PASSWORD '${appPassword}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT CONNECTION LIMIT 50`);

  const exists = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", [dbName]);
  if (!exists.rowCount) {
    await client.query(`CREATE DATABASE ${dbName} OWNER ${owner}`);
  }
} finally {
  await client.end();
}

const consoleClient = new Client({
  host: "127.0.0.1",
  port,
  database: dbName,
  user: adminUser,
  password: adminPassword,
  connectionTimeoutMillis: 5000,
});
try {
  await consoleClient.connect();
  await consoleClient.query(`ALTER DATABASE ${dbName} OWNER TO ${owner}`);
  await consoleClient.query(`REVOKE ALL ON DATABASE ${dbName} FROM PUBLIC`);
  await consoleClient.query(`GRANT CONNECT ON DATABASE ${dbName} TO ${owner}, ${app}`);
  await consoleClient.query("REVOKE ALL ON SCHEMA public FROM PUBLIC");
  await consoleClient.query(`ALTER SCHEMA public OWNER TO ${owner}`);
  await consoleClient.query(`GRANT USAGE ON SCHEMA public TO ${app}`);
  await consoleClient.query(`REVOKE CREATE ON SCHEMA public FROM ${app}`);
  process.stdout.write("Console database and restricted roles are ready.\n");
} finally {
  await consoleClient.end();
}
