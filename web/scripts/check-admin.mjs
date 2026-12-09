import fs from "node:fs";
import path from "node:path";
import { stdout, stderr } from "node:process";
import pg from "pg";

if (process.argv.length !== 2) {
  throw new Error("check-admin does not accept command-line arguments.");
}

const root = path.resolve(import.meta.dirname, "..", "..");
const env = Object.fromEntries(fs.readFileSync(path.join(root, ".env"), "utf8").split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith("#") && line.includes("="))
  .map((line) => {
    const index = line.indexOf("=");
    return [line.slice(0, index).trim(), line.slice(index + 1).trim()];
  }));

async function main() {
  for (const key of ["CONSOLE_DB", "CONSOLE_APP_USER", "CONSOLE_APP_PASSWORD", "POSTGRES_PORT"]) {
    if (!env[key]) throw new Error(`${key} is missing from .env.`);
  }
  if (env.CONSOLE_DB !== "console" || env.CONSOLE_APP_USER !== "console_app" || !/^[A-Za-z0-9]{32,128}$/.test(env.CONSOLE_APP_PASSWORD)) {
    throw new Error("Console application role configuration is invalid.");
  }
  const port = Number(env.POSTGRES_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("POSTGRES_PORT is invalid.");

  const client = new pg.Client({
    host: "127.0.0.1",
    port,
    database: env.CONSOLE_DB,
    user: env.CONSOLE_APP_USER,
    password: env.CONSOLE_APP_PASSWORD,
    connectionTimeoutMillis: 5000,
  });
  try {
    await client.connect();
    await client.query("SET statement_timeout = '5s'");
    const count = await client.query("SELECT count(*)::int AS count FROM public.users WHERE is_admin = true");
    const admins = await client.query("SELECT email, status FROM public.users WHERE is_admin = true ORDER BY email");
    stdout.write(`${count.rows[0].count}\n`);
    for (const admin of admins.rows) stdout.write(`${admin.email}\t${admin.status}\n`);
  } catch {
    throw new Error("Could not query admin accounts in the local console database. Check that Postgres is running and console migrations have completed.");
  } finally {
    await client.end().catch(() => {});
  }
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : "Admin account check failed.";
  stderr.write(`${message}\n`);
  process.exitCode = 1;
});
