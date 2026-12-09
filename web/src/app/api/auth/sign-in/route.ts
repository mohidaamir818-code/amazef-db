import argon2 from "argon2";
import { randomBytes } from "node:crypto";
import { appendSessionCookies, getRequestIp, requestHasValidOrigin, verifyCsrf } from "@/lib/auth";
import { getConsolePool } from "@/lib/console-database";
import { clearLoginFailures, isLoginRateLimited, issueSession, normalizeEmail, recordLoginFailure, verifyPassword, writeAudit } from "@/lib/auth-service";

let dummyHashPromise: Promise<string> | undefined;
function dummyHash(): Promise<string> {
  dummyHashPromise ??= argon2.hash(randomBytes(32), { type: argon2.argon2id, memoryCost: 19456, timeCost: 2, parallelism: 1 });
  return dummyHashPromise;
}

function unavailable() {
  return Response.json({ error: "Sign-in is temporarily unavailable." }, { status: 503 });
}

function blocked() {
  return Response.json({ error: "Email or password is incorrect, or sign-in is temporarily unavailable." }, { status: 429 });
}

export async function POST(request: Request) {
  if (!requestHasValidOrigin(request)) {
    console.warn("[auth.sign-in] rejected step=origin_check");
    return Response.json({ error: "Refresh the page and try again." }, { status: 403 });
  }
  if (!await verifyCsrf(request)) {
    console.warn("[auth.sign-in] rejected step=csrf_token");
    return Response.json({ error: "Refresh the page and try again." }, { status: 403 });
  }
  let body: { email?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Email or password is incorrect." }, { status: 401 });
  }
  const email = normalizeEmail(typeof body.email === "string" ? body.email : "");
  const password = typeof body.password === "string" && body.password.length <= 128 ? body.password : "";
  const ip = getRequestIp(request);

  try {
    if (await isLoginRateLimited(email, ip)) {
      console.warn("[auth.sign-in] rejected step=rate_limit");
      return blocked();
    }
    const { rows } = await getConsolePool().query<{
      id: string; email: string; full_name: string; password_hash: string; status: string; is_admin: boolean;
    }>(`SELECT id, email, full_name, password_hash, status, is_admin FROM public.users WHERE email = $1 LIMIT 1`, [email]);
    const user = rows[0];
    const valid = await verifyPassword(user?.password_hash ?? await dummyHash(), password);
    if (!user || !valid || user.status !== "active") {
      if (await recordLoginFailure(email, ip)) {
        console.warn("[auth.sign-in] rejected step=rate_limit");
        return blocked();
      }
      console.warn("[auth.sign-in] rejected step=credentials_or_inactive_account");
      return Response.json({ error: "Email or password is incorrect." }, { status: 401 });
    }

    await clearLoginFailures(email, ip);
    await writeAudit({ actorUserId: user.id, action: "auth.sign_in", targetType: "user", targetId: user.id });
    const session = await issueSession(user.id, request);
    const response = Response.json({ user: { id: user.id, email: user.email, fullName: user.full_name, isAdmin: user.is_admin } });
    appendSessionCookies(response, session.sessionToken, session.csrfToken, session.expiresAt);
    return response;
  } catch {
    console.error("[auth.sign-in] failed step=database_or_session");
    return unavailable();
  }
}
