import fs from "node:fs";
import path from "node:path";
import { StringDecoder } from "node:string_decoder";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { createHash } from "node:crypto";
import argon2 from "argon2";
import pg from "pg";

if (process.argv.length !== 2) {
  throw new Error("Passwords are never accepted as command-line arguments. Run npm run reset-admin-password with no arguments.");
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
    throw new Error("Hidden password input needs an interactive terminal. Set ADMIN_PASSWORD in the current PowerShell session as described in the reset instructions.");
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
        if (character === "\u0003") return finish(new Error("Password reset cancelled."));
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
      finish(new Error("Could not enable hidden password input. Use a supported interactive terminal or ADMIN_PASSWORD in the current PowerShell session."));
    }
  });
}

async function askForCredentials() {
  const environmentCredentials = ["ADMIN_EMAIL", "ADMIN_NAME", "ADMIN_PASSWORD"].every((key) => Boolean(process.env[key]));
  if (environmentCredentials) {
    const result = { email: process.env.ADMIN_EMAIL.trim().toLowerCase(), password: process.env.ADMIN_PASSWORD };
    delete process.env.ADMIN_EMAIL;
    delete process.env.ADMIN_NAME;
    delete process.env.ADMIN_PASSWORD;
    stdout.write("Using admin details from environment variables.\n");
    return result;
  }
  delete process.env.ADMIN_EMAIL;
  delete process.env.ADMIN_NAME;
  delete process.env.ADMIN_PASSWORD;
  if (!stdin.isTTY) throw new Error("Set ADMIN_EMAIL, ADMIN_NAME, and ADMIN_PASSWORD, or run this command in an interactive terminal.");
  const rl = createInterface({ input: stdin, output: stdout });
  let email;
  try {
    email = (await rl.question("Admin email to reset: ")).trim().toLowerCase();
    stdout.write("Email received.\n");
  } finally {
    rl.close();
  }
  const password = await askHidden("New admin password (hidden): ");
  stdout.write("Password received.\n");
  const confirmation = await askHidden("Confirm new password (hidden): ");
  stdout.write("Password confirmation received.\n");
  if (password !== confirmation) throw new Error("Passwords do not match.");
  return { email, password };
}

async function main() {
  const { email, password } = await askForCredentials();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid email address.");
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
    throw new Error(`Could not connect to the local console database at 127.0.0.1:${port}. Start Postgres with "docker compose up -d" and retry.`);
  }

  try {
    await client.query("SET statement_timeout = '5s'");
    await client.query("SET lock_timeout = '5s'");
    await client.query("BEGIN");
    const user = await client.query(
      "SELECT id, status FROM public.users WHERE email = $1 AND is_admin = true LIMIT 1",
      [email],
    );
    if (!user.rows[0]) throw new Error("No administrator account exists with that email. Run npm run create-admin first.");
    if (user.rows[0].status !== "active") throw new Error("This administrator account is not active; password reset will not change its status.");

    const userId = user.rows[0].id;
    await client.query("UPDATE public.users SET password_hash = $1 WHERE id = $2", [passwordHash, userId]);
    const revoked = await client.query("UPDATE public.sessions SET revoked_at = now() WHERE user_id = $1 AND revoked_at IS NULL", [userId]);
    const emailHash = createHash("sha256").update(email).digest();
    await client.query("DELETE FROM public.login_rate_limits WHERE dimension = 'email' AND subject_hash = $1", [emailHash]);
    await client.query("INSERT INTO public.audit_log (actor_user_id, action, target_type, target_id) VALUES ($1, 'admin.password_reset', 'user', $1)", [userId]);
    await client.query("COMMIT");
    stdout.write(`Administrator password reset. Revoked ${revoked.rowCount ?? 0} active session(s). Sign in again at /sign-in.\n`);
  } catch (error) {
    try { await client.query("ROLLBACK"); } catch { /* Transaction may not have started or connection may be closed. */ }
    if (error instanceof Error && (error.message.startsWith("No administrator account") || error.message.startsWith("This administrator account"))) throw error;
    if (error instanceof Error && /timeout/i.test(error.message)) throw new Error("The console database did not respond in time. Check Postgres and retry.");
    throw new Error("Could not reset the administrator password. Check that console migrations completed, then retry.");
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : "Password reset failed.";
  console.error(`Admin password reset failed: ${message}`);
  process.exitCode = 1;
});
