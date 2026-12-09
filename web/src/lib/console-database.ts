import "server-only";
import fs from "node:fs";
import path from "node:path";
import { Pool, type Pool as PgPool } from "pg";

type Values = Record<string, string>;
const root = path.resolve(process.cwd(), "..");
const globals = globalThis as typeof globalThis & { __consolePool?: PgPool };
let cachedValues: Values | undefined;

function getValues(): Values {
  if (cachedValues) return cachedValues;
  const file = path.join(root, ".env");
  const values: Values = {};
  try {
    for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const index = trimmed.indexOf("=");
      if (index > 0) values[trimmed.slice(0, index).trim()] = trimmed.slice(index + 1).trim();
    }
  } catch {
    throw new Error("Console environment configuration is missing.");
  }
  cachedValues = { ...values, ...Object.fromEntries(Object.entries(process.env).filter((entry): entry is [string, string] => typeof entry[1] === "string")) };
  return cachedValues;
}

export function getConsoleSetting(name: string): string | undefined {
  return getValues()[name];
}

export function isEnabled(name: "ALLOW_SIGNUP" | "ENABLE_SQL_EDITOR"): boolean {
  return getConsoleSetting(name)?.trim().toLowerCase() === "true";
}

export function getConsolePool(): PgPool {
  if (!globals.__consolePool) {
    const values = getValues();
    const required = ["CONSOLE_DB", "CONSOLE_OWNER_USER", "CONSOLE_OWNER_PASSWORD", "CONSOLE_APP_USER", "CONSOLE_APP_PASSWORD", "POSTGRES_PORT"];
    if (required.some((name) => !values[name])) throw new Error("Console database configuration is incomplete.");
    if (values.CONSOLE_DB !== "console" || values.CONSOLE_APP_USER !== "console_app" || values.CONSOLE_OWNER_USER !== "console_owner") {
      throw new Error("Console database and role names are invalid.");
    }
    if (!/^[A-Za-z0-9]{32,128}$/.test(values.CONSOLE_APP_PASSWORD)) throw new Error("Console application password is invalid.");
    const port = Number(values.POSTGRES_PORT);
    if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Postgres port is invalid.");
    globals.__consolePool = new Pool({
      host: "127.0.0.1",
      port,
      database: values.CONSOLE_DB,
      user: values.CONSOLE_APP_USER,
      password: values.CONSOLE_APP_PASSWORD,
      max: 8,
      connectionTimeoutMillis: 3000,
      idleTimeoutMillis: 10000,
      application_name: "amazef-console",
    });
  }
  return globals.__consolePool;
}
