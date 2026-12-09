import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { runner } from "node-pg-migrate";

const root = path.resolve(import.meta.dirname, "..", "..");
const env = Object.fromEntries(fs.readFileSync(path.join(root, ".env"), "utf8").split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith("#") && line.includes("="))
  .map((line) => {
    const index = line.indexOf("=");
    return [line.slice(0, index).trim(), line.slice(index + 1).trim()];
  }));
for (const key of ["CONSOLE_DB", "CONSOLE_OWNER_USER", "CONSOLE_OWNER_PASSWORD", "POSTGRES_PORT"]) {
  if (!env[key]) throw new Error(`${key} is missing from .env.`);
}
if (env.CONSOLE_DB !== "console" || env.CONSOLE_OWNER_USER !== "console_owner" || !/^[A-Za-z0-9]{32,128}$/.test(env.CONSOLE_OWNER_PASSWORD)) {
  throw new Error("Console migration credentials do not meet the local role requirements.");
}
const port = Number(env.POSTGRES_PORT);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("POSTGRES_PORT is invalid.");
const connectionString = `postgres://${encodeURIComponent(env.CONSOLE_OWNER_USER)}:${encodeURIComponent(env.CONSOLE_OWNER_PASSWORD)}@127.0.0.1:${port}/${encodeURIComponent(env.CONSOLE_DB)}`;
const direction = process.argv[2];
if (!new Set(["up", "down"]).has(direction)) throw new Error("Usage: npm run console:migrate:up|console:migrate:down");

await runner({
  databaseUrl: connectionString,
  dir: path.join(root, "web", "migrations", "console"),
  direction,
  count: direction === "up" ? Number.POSITIVE_INFINITY : 1,
  migrationsTable: "pgmigrations",
  migrationsSchema: "console_ops",
  schema: "public",
  createSchema: false,
  createMigrationsSchema: true,
  singleTransaction: true,
  checkOrder: true,
  verbose: false,
});
process.stdout.write(`Console migrations ${direction} complete.\n`);
