import { readFileSync } from "node:fs";
import path from "node:path";
import { Pool, type Pool as PgPool } from "pg";

type EnvValues = Record<string, string>;

const globalWithPool = globalThis as typeof globalThis & { __amazefLocalPool?: PgPool };

function readProjectEnv(): EnvValues {
  const env: EnvValues = Object.fromEntries(
    Object.entries(process.env).filter((entry): entry is [string, string] => typeof entry[1] === "string"),
  );
  const envPath = path.resolve(process.cwd(), "..", ".env");
  let contents: string;
  try {
    contents = readFileSync(envPath, "utf8");
  } catch {
    throw new Error("Local database configuration is missing.");
  }

  for (const line of contents.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const splitAt = trimmed.indexOf("=");
    if (splitAt > 0) {
      const key = trimmed.slice(0, splitAt).trim();
      if (!env[key]) env[key] = trimmed.slice(splitAt + 1).trim();
    }
  }
  return env;
}

function getConnectionString(): string {
  const env = readProjectEnv();
  const required = ["MIGRATOR_DB_USER", "MIGRATOR_DB_PASSWORD", "POSTGRES_DB", "POSTGRES_PORT", "PGBOUNCER_PORT"];
  if (required.some((key) => !env[key])) throw new Error("Local database configuration is incomplete.");
  if (env.MIGRATOR_DB_USER !== "amazef_migrator" || env.POSTGRES_DB !== "amazef") {
    throw new Error("The local SQL editor requires the project migration role and database.");
  }
  if (!/^[A-Za-z0-9]{32,128}$/.test(env.MIGRATOR_DB_PASSWORD)) {
    throw new Error("The local migration password is invalid.");
  }

  const directUrl = env.DATABASE_URL_DIRECT || "";
  const user = encodeURIComponent(env.MIGRATOR_DB_USER);
  const password = encodeURIComponent(env.MIGRATOR_DB_PASSWORD);
  const database = encodeURIComponent(env.POSTGRES_DB);
  const urlText = directUrl || `postgres://${user}:${password}@127.0.0.1:${env.POSTGRES_PORT}/${database}`;
  let url: URL;
  try {
    url = new URL(urlText);
  } catch {
    throw new Error("The local database URL is invalid.");
  }

  const hostname = url.hostname.replace(/^\[|\]$/g, "");
  const localHost = hostname === "127.0.0.1" || hostname === "localhost" || hostname === "::1";
  if (!localHost || !url.port || url.port !== env.POSTGRES_PORT || url.port === env.PGBOUNCER_PORT) {
    throw new Error("The SQL editor only connects directly to local PostgreSQL.");
  }
  if (decodeURIComponent(url.username) !== "amazef_migrator" || decodeURIComponent(url.pathname.slice(1)) !== "amazef") {
    throw new Error("The SQL editor requires the project migration role and database.");
  }
  return url.toString();
}

export function isLocalEditorRequest(request: Request, requireSameOrigin = false): boolean {
  const hostHeader = request.headers.get("host");
  if (!hostHeader) return false;

  let requestUrl: URL;
  try {
    requestUrl = new URL(`http://${hostHeader}`);
  } catch {
    return false;
  }
  const host = requestUrl.hostname.replace(/^\[|\]$/g, "").toLowerCase();
  if (!new Set(["localhost", "127.0.0.1", "::1"]).has(host)) return false;

  const originHeader = request.headers.get("origin");
  if (!originHeader) return !requireSameOrigin;
  try {
    const origin = new URL(originHeader);
    const originHost = origin.hostname.replace(/^\[|\]$/g, "").toLowerCase();
    return origin.protocol === "http:" && origin.host === requestUrl.host && new Set(["localhost", "127.0.0.1", "::1"]).has(originHost);
  } catch {
    return false;
  }
}

export function getLocalDatabasePool(): PgPool {
  if (!globalWithPool.__amazefLocalPool) {
    globalWithPool.__amazefLocalPool = new Pool({
      connectionString: getConnectionString(),
      max: 2,
      connectionTimeoutMillis: 2500,
      idleTimeoutMillis: 10000,
    });
  }
  return globalWithPool.__amazefLocalPool;
}
