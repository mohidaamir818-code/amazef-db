import "server-only";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";
import { cookies } from "next/headers";
import { getConsolePool, getConsoleSetting } from "@/lib/console-database";

export const SESSION_COOKIE = "amazef_console_session";
export const CSRF_COOKIE = "amazef_console_csrf";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 14;

export type AuthUser = { id: string; email: string; fullName: string; isAdmin: boolean };
export type AuthSession = { user: AuthUser; tokenHash: Buffer; csrfHash: Buffer; expiresAt: Date };
export type ProjectAccess = { user: AuthUser; project: { id: string; organizationId: string; name: string; slug: string; status: string; region: string; plan: string }; organization: { id: string; name: string; slug: string } };
export type OrganizationAccess = { user: AuthUser; organization: { id: string; name: string; slug: string }; role: "owner" | "admin" | "member" };

export class AuthError extends Error {
  constructor(public readonly status: 401 | 403 | 404, message = "Request not authorized.") {
    super(message);
  }
}

export function hashToken(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

export function createOpaqueToken(): string {
  return randomBytes(32).toString("base64url");
}

function constantTimeEqual(left: string, right: string): boolean {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

function cookieFromHeader(header: string | null, name: string): string | undefined {
  for (const item of (header ?? "").split(";")) {
    const separator = item.indexOf("=");
    if (separator < 0 || item.slice(0, separator).trim() !== name) continue;
    return decodeURIComponent(item.slice(separator + 1).trim());
  }
  return undefined;
}

async function requestCookie(request: Request | undefined, name: string): Promise<string | undefined> {
  if (request) return cookieFromHeader(request.headers.get("cookie"), name);
  return (await cookies()).get(name)?.value;
}

export async function getSession(request?: Request): Promise<AuthSession | null> {
  const token = await requestCookie(request, SESSION_COOKIE);
  if (!token || !/^[A-Za-z0-9_-]{43}$/.test(token)) return null;
  const tokenHash = hashToken(token);
  const { rows } = await getConsolePool().query<{
    id: string; email: string; full_name: string; is_admin: boolean; csrf_hash: Buffer; expires_at: Date;
  }>(`
    SELECT s.user_id AS id, u.email, u.full_name, u.is_admin, s.csrf_hash, s.expires_at
    FROM public.sessions s
    JOIN public.users u ON u.id = s.user_id
    WHERE s.token_hash = $1 AND s.revoked_at IS NULL
      AND s.expires_at > now() AND u.status = 'active'
    LIMIT 1
  `, [tokenHash]);
  const row = rows[0];
  if (!row) return null;
  return {
    user: { id: row.id, email: row.email, fullName: row.full_name, isAdmin: row.is_admin },
    tokenHash,
    csrfHash: row.csrf_hash,
    expiresAt: row.expires_at,
  };
}

export async function requireUser(request?: Request): Promise<AuthUser> {
  const session = await getSession(request);
  if (!session) throw new AuthError(401, "Authentication required.");
  return session.user;
}

export async function requireAdmin(request?: Request): Promise<AuthUser> {
  const user = await requireUser(request);
  if (!user.isAdmin) throw new AuthError(403, "Administrator access required.");
  return user;
}

export async function requireOrganizationAccess(organizationId: string, request?: Request): Promise<OrganizationAccess> {
  const user = await requireUser(request);
  if (!isUuid(organizationId)) throw new AuthError(404, "Organization not found.");
  const { rows } = await getConsolePool().query<{ id: string; name: string; slug: string; role: "owner" | "admin" | "member" }>(`
    SELECT o.id, o.name, o.slug, m.role
    FROM public.organizations o
    JOIN public.memberships m ON m.organization_id = o.id
    WHERE o.id = $1 AND m.user_id = $2
    LIMIT 1
  `, [organizationId, user.id]);
  if (!rows[0]) throw new AuthError(404, "Organization not found.");
  return { user, organization: { id: rows[0].id, name: rows[0].name, slug: rows[0].slug }, role: rows[0].role };
}

export async function requireProjectAccess(projectId: string, request?: Request): Promise<ProjectAccess> {
  const user = await requireUser(request);
  if (!isUuid(projectId)) throw new AuthError(404, "Project not found.");
  const { rows } = await getConsolePool().query<{
    id: string; organization_id: string; name: string; slug: string; status: string; region: string; plan: string;
    organization_name: string; organization_slug: string;
  }>(`
    SELECT p.id, p.organization_id, p.name, p.slug, p.status, p.region, p.plan,
      o.name AS organization_name, o.slug AS organization_slug
    FROM public.projects p
    JOIN public.organizations o ON o.id = p.organization_id
    JOIN public.memberships m ON m.organization_id = p.organization_id
    WHERE p.id = $1 AND m.user_id = $2 AND p.status = 'active'
    LIMIT 1
  `, [projectId, user.id]);
  const project = rows[0];
  if (!project) throw new AuthError(404, "Project not found.");
  return {
    user,
    project: { id: project.id, organizationId: project.organization_id, name: project.name, slug: project.slug, status: project.status, region: project.region, plan: project.plan },
    organization: { id: project.organization_id, name: project.organization_name, slug: project.organization_slug },
  };
}

export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export function requestHasValidOrigin(request: Request): boolean {
  const originValue = request.headers.get("origin");
  if (!originValue) return false;
  try {
    const origin = new URL(originValue);
    const configured = getConsoleSetting("APP_ORIGIN")?.trim();
    if (configured) return origin.origin === new URL(configured).origin;
    if (process.env.NODE_ENV === "production") return false;
    const requestUrl = new URL(request.url);
    return origin.origin === requestUrl.origin;
  } catch {
    return false;
  }
}

export async function verifyCsrf(request: Request, session?: AuthSession | null): Promise<boolean> {
  if (!requestHasValidOrigin(request)) return false;
  const cookieToken = cookieFromHeader(request.headers.get("cookie"), CSRF_COOKIE);
  const headerToken = request.headers.get("x-csrf-token") ?? "";
  if (!cookieToken || !/^[A-Za-z0-9_-]{43}$/.test(cookieToken) || !constantTimeEqual(cookieToken, headerToken)) return false;
  if (session && !timingSafeEqual(hashToken(cookieToken), session.csrfHash)) return false;
  return true;
}

export function getRequestIp(request: Request): string | null {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const candidate = forwarded || request.headers.get("x-real-ip")?.trim() || "";
  return candidate && candidate.length <= 64 && isIP(candidate) ? candidate : null;
}

export function appendSessionCookies(response: Response, sessionToken: string, csrfToken: string, expiresAt: Date): void {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  const maxAge = Math.max(0, Math.floor((expiresAt.getTime() - Date.now()) / 1000));
  response.headers.append("Set-Cookie", `${SESSION_COOKIE}=${sessionToken}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`);
  response.headers.append("Set-Cookie", `${CSRF_COOKIE}=${csrfToken}; Path=/; SameSite=Lax; Max-Age=${maxAge}${secure}`);
}

export function appendCsrfCookie(response: Response, token: string): void {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  response.headers.append("Set-Cookie", `${CSRF_COOKIE}=${token}; Path=/; SameSite=Lax; Max-Age=${SESSION_MAX_AGE_SECONDS}${secure}`);
}

export function appendClearedAuthCookies(response: Response): void {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  response.headers.append("Set-Cookie", `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`);
  response.headers.append("Set-Cookie", `${CSRF_COOKIE}=; Path=/; SameSite=Lax; Max-Age=0${secure}`);
}

export function authErrorResponse(error: unknown): Response {
  if (error instanceof AuthError) return Response.json({ error: error.message }, { status: error.status });
  return Response.json({ error: "The request could not be completed." }, { status: 500 });
}
