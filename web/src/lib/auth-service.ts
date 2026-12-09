import "server-only";
import argon2 from "argon2";
import { createHash, randomUUID } from "node:crypto";
import { getConsolePool } from "@/lib/console-database";
import { createOpaqueToken, getRequestIp, hashToken, SESSION_MAX_AGE_SECONDS, type AuthUser } from "@/lib/auth";

export const ARGON2_OPTIONS = {
  type: argon2.argon2id,
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1,
} as const;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function hashPassword(password: string): Promise<string> {
  return argon2.hash(password, ARGON2_OPTIONS);
}

export async function verifyPassword(hash: string, password: string): Promise<boolean> {
  try {
    return await argon2.verify(hash, password);
  } catch {
    return false;
  }
}

export async function issueSession(userId: string, request: Request) {
  const sessionToken = createOpaqueToken();
  const csrfToken = createOpaqueToken();
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000);
  const agent = request.headers.get("user-agent")?.slice(0, 1024) || null;
  const ip = getRequestIp(request);
  await getConsolePool().query(`
    INSERT INTO public.sessions (token_hash, csrf_hash, user_id, expires_at, ip, user_agent)
    VALUES ($1, $2, $3, $4, $5::inet, $6)
  `, [hashToken(sessionToken), hashToken(csrfToken), userId, expiresAt, ip, agent]);
  return { sessionToken, csrfToken, expiresAt };
}

function rateHash(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

export async function isLoginRateLimited(email: string, ip: string | null): Promise<boolean> {
  const emailHash = rateHash(email);
  const ipHash = rateHash(ip ?? "unknown-client-ip");
  const { rows } = await getConsolePool().query<{ blocked: boolean }>(`
    SELECT bool_or(blocked_until > now()) AS blocked
    FROM public.login_rate_limits
    WHERE (dimension = 'email' AND subject_hash = $1)
       OR (dimension = 'ip' AND subject_hash = $2)
  `, [emailHash, ipHash]);
  return rows[0]?.blocked === true;
}

export async function recordLoginFailure(email: string, ip: string | null): Promise<boolean> {
  const pool = getConsolePool();
  const subjects = [
    ["email", rateHash(email)] as const,
    ["ip", rateHash(ip ?? "unknown-client-ip")] as const,
  ];
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    for (const [dimension, subjectHash] of subjects) {
      await client.query(`
        INSERT INTO public.login_rate_limits (dimension, subject_hash, attempts)
        VALUES ($1, $2, 1)
        ON CONFLICT (dimension, subject_hash) DO UPDATE SET
          attempts = CASE
            WHEN public.login_rate_limits.window_started_at < now() - interval '15 minutes' THEN 1
            ELSE public.login_rate_limits.attempts + 1
          END,
          window_started_at = CASE
            WHEN public.login_rate_limits.window_started_at < now() - interval '15 minutes' THEN now()
            ELSE public.login_rate_limits.window_started_at
          END,
          blocked_until = CASE
            WHEN (CASE
              WHEN public.login_rate_limits.window_started_at < now() - interval '15 minutes' THEN 1
              ELSE public.login_rate_limits.attempts + 1
            END) >= 5
            THEN now() + make_interval(secs => LEAST(900, (30 * power(2, LEAST(GREATEST(
              (CASE
                WHEN public.login_rate_limits.window_started_at < now() - interval '15 minutes' THEN 1
                ELSE public.login_rate_limits.attempts + 1
              END) - 5, 0), 5)))::int))
            ELSE NULL
          END,
          updated_at = now()
      `, [dimension, subjectHash]);
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
  return isLoginRateLimited(email, ip);
}

export async function clearLoginFailures(email: string, ip: string | null): Promise<void> {
  await getConsolePool().query(`
    DELETE FROM public.login_rate_limits
    WHERE (dimension = 'email' AND subject_hash = $1)
       OR (dimension = 'ip' AND subject_hash = $2)
  `, [rateHash(email), rateHash(ip ?? "unknown-client-ip")]);
}

export async function createAccount(input: { email: string; password: string; fullName: string }): Promise<AuthUser> {
  const email = normalizeEmail(input.email);
  const passwordHash = await hashPassword(input.password);
  const id = randomUUID();
  const { rows } = await getConsolePool().query<{ id: string; email: string; full_name: string; is_admin: boolean }>(`
    INSERT INTO public.users (id, email, full_name, password_hash)
    VALUES ($1, $2, $3, $4)
    RETURNING id, email, full_name, is_admin
  `, [id, email, input.fullName.trim(), passwordHash]);
  return { id: rows[0].id, email: rows[0].email, fullName: rows[0].full_name, isAdmin: rows[0].is_admin };
}

export async function writeAudit(input: {
  actorUserId: string | null;
  action: string;
  targetType: string;
  targetId?: string | null;
  metadata?: Record<string, unknown>;
}) {
  await getConsolePool().query(`
    INSERT INTO public.audit_log (actor_user_id, action, target_type, target_id, metadata)
    VALUES ($1, $2, $3, $4, $5::jsonb)
  `, [input.actorUserId, input.action, input.targetType, input.targetId ?? null, JSON.stringify(input.metadata ?? {})]);
}

export function validEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validPassword(password: string): boolean {
  return password.length >= 12 && password.length <= 128;
}
