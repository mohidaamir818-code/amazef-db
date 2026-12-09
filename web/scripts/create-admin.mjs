import fs from "node:fs";
import path from "node:path";
import { StringDecoder } from "node:string_decoder";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { randomUUID } from "node:crypto";
import argon2 from "argon2";
import pg from "pg";

if (process.argv.length !== 2) {
  throw new Error("Credentials are never accepted as command-line arguments. Run npm run create-admin with no arguments.");
}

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
  throw new Error("Console owner role configuration is invalid.");
}
const port = Number(env.POSTGRES_PORT);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("POSTGRES_PORT is invalid.");

function askHidden(prompt) {
  if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
    throw new Error("Hidden password input needs an interactive terminal. Use the ADMIN_EMAIL, ADMIN_NAME, and ADMIN_PASSWORD environment-variable fallback instead.");
  }

  stdout.write(prompt);
  const decoder = new StringDecoder("utf8");
  let value = "";
  let finished = false;

  return new Promise((resolve, reject) => {
    const finish = (error) => {
      if (finished) return;
      finished = true;
      stdin.off("data", onData);
      stdin.off("error", onError);
      try { stdin.setRawMode(false); } catch { /* Terminal may already be closing. */ }
      stdin.pause();
      stdout.write("\n");
      if (error) reject(error); else resolve(value);
    };

    const onError = (error) => finish(new Error(`Could not read hidden password input: ${error.message}`));
    const onData = (chunk) => {
      for (const character of decoder.write(chunk)) {
        if (character === "\u0003") return finish(new Error("Admin setup cancelled."));
        if (character === "\r" || character === "\n") {
          decoder.end();
          return finish();
        }
        if (character === "\u007f" || character === "\b") value = value.slice(0, -1);
        else if (character >= " " && value.length < 128) value += character;
      }
    };

    try {
      stdin.setRawMode(true);
      stdin.resume();
      stdin.on("data", onData);
      stdin.once("error", onError);
    } catch {
      finish(new Error("Could not enable hidden password input. Run this command in a supported interactive terminal or use the environment-variable fallback."));
    }
  });
}

async function askIdentity() {
  const environmentCredentials = ["ADMIN_EMAIL", "ADMIN_NAME", "ADMIN_PASSWORD"].every((key) => Boolean(process.env[key]));
  if (environmentCredentials) {
    const result = { email: process.env.ADMIN_EMAIL.trim(), fullName: process.env.ADMIN_NAME.trim(), password: process.env.ADMIN_PASSWORD };
    delete process.env.ADMIN_EMAIL;
    delete process.env.ADMIN_NAME;
    delete process.env.ADMIN_PASSWORD;
    stdout.write("Using admin details from environment variables.\n");
    return result;
  }
  delete process.env.ADMIN_EMAIL;
  delete process.env.ADMIN_NAME;
  delete process.env.ADMIN_PASSWORD;

  if (!stdin.isTTY) {
    throw new Error("Run npm run create-admin in an interactive Cursor/PowerShell terminal, or set ADMIN_EMAIL, ADMIN_NAME, and ADMIN_PASSWORD in the current shell session.");
  }

  const rl = createInterface({ input: stdin, output: stdout });
  let email;
  let fullName;
  try {
    email = (await rl.question("Admin email: ")).trim();
    stdout.write("Email received.\n");
    fullName = (await rl.question("Admin name: ")).trim();
    stdout.write("Name received.\n");
  } finally {
    rl.close();
  }
  const password = await askHidden("Admin password (hidden): ");
  stdout.write("Password received.\n");
  const confirmation = await askHidden("Confirm password (hidden): ");
  stdout.write("Password confirmation received.\n");
  if (password !== confirmation) throw new Error("Passwords do not match.");
  return { email, fullName, password };
}

async function main() {
  const { email, fullName, password } = await askIdentity();
  const normalizedEmail = email.toLowerCase();
  if (normalizedEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) throw new Error("Enter a valid email address.");
  if (!fullName || fullName.length > 80) throw new Error("Admin name must be 1 to 80 characters.");
  if (password.length < 12 || password.length > 128) throw new Error("Password must be 12 to 128 characters.");

  const passwordHash = await argon2.hash(password, { type: argon2.argon2id, memoryCost: 19456, timeCost: 2, parallelism: 1 });
  const client = new pg.Client({
    host: "127.0.0.1",
    port,
    database: env.CONSOLE_DB,
    user: env.CONSOLE_OWNER_USER,
    password: env.CONSOLE_OWNER_PASSWORD,
    connectionTimeoutMillis: 5000,
  });

  try {
    await client.connect();
  } catch {
    throw new Error(`Could not connect to the local console database at 127.0.0.1:${port}. Start Postgres with "docker compose up -d" and run "npm run console:migrate:up", then retry.`);
  }

  try {
    await client.query("SET statement_timeout = '5s'");
    await client.query("SET lock_timeout = '5s'");
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(hashtext('amazef-console-first-admin'))");
    const existingAdmin = await client.query("SELECT 1 FROM public.users WHERE is_admin = true LIMIT 1");
    if (existingAdmin.rowCount) throw new Error("An administrator already exists. Sign in with that account instead.");
    const existingEmail = await client.query("SELECT 1 FROM public.users WHERE email = $1 LIMIT 1", [normalizedEmail]);
    if (existingEmail.rowCount) throw new Error("An account with this email already exists. Use a different email address.");

    const id = randomUUID();
    await client.query("INSERT INTO public.users (id, full_name, email, password_hash, is_admin) VALUES ($1, $2, $3, $4, true)", [id, fullName, normalizedEmail, passwordHash]);
    await client.query("INSERT INTO public.audit_log (actor_user_id, action, target_type, target_id) VALUES ($1, 'admin.bootstrap', 'user', $1)", [id]);
    await client.query("COMMIT");
    stdout.write(`Admin created for ${normalizedEmail}. Sign in at /sign-in.\n`);
  } catch (error) {
    try { await client.query("ROLLBACK"); } catch { /* Transaction may not have started or connection may be closed. */ }
    if (error instanceof Error && (error.message.includes("An administrator already exists") || error.message.includes("An account with this email already exists"))) throw error;
    if (error instanceof Error && /timeout/i.test(error.message)) throw new Error("The console database did not respond in time. Check Postgres and retry.");
    throw new Error("Could not create the administrator account in the console database. Check that its migrations completed, then retry.");
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : "Admin setup failed.";
  console.error(`Admin setup failed: ${message}`);
  process.exitCode = 1;
});
