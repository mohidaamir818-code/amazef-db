import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { after, test } from "node:test";
import { createHash, randomUUID } from "node:crypto";
import pg from "pg";
import { GET as authMe } from "../src/app/api/auth/me/route";
import { POST as signIn } from "../src/app/api/auth/sign-in/route";
import { POST as runSql } from "../src/app/api/sql/route";
import { GET as projectGet } from "../src/app/api/projects/[projectId]/route";
import { createOpaqueToken, SESSION_COOKIE, CSRF_COOKIE } from "../src/lib/auth";
import { hashPassword, issueSession } from "../src/lib/auth-service";
import { getConsolePool } from "../src/lib/console-database";

Reflect.set(process.env, "NODE_ENV", "production");
process.env.APP_ORIGIN = "https://console.test";

const origin = "https://console.test";
const appPool = getConsolePool();
const testUserIds: string[] = [];
const testOrganizationIds: string[] = [];
const testProjectIds: string[] = [];
const rateHashes: Buffer[] = [];

function makeRequest(pathname: string, options: { method?: string; body?: unknown; csrfToken?: string; cookie?: string; ip?: string } = {}) {
  const headers = new Headers({ Host: "console.test", Origin: origin });
  if (options.body !== undefined) headers.set("Content-Type", "application/json");
  if (options.csrfToken) {
    headers.set("Cookie", `${CSRF_COOKIE}=${options.csrfToken}${options.cookie ? `; ${options.cookie}` : ""}`);
    headers.set("X-CSRF-Token", options.csrfToken);
  } else if (options.cookie) headers.set("Cookie", options.cookie);
  if (options.ip) headers.set("X-Forwarded-For", options.ip);
  return new Request(`${origin}${pathname}`, {
    method: options.method ?? "GET",
    headers,
    ...(options.body === undefined ? {} : { body: JSON.stringify(options.body) }),
  });
}

async function createTestUser(options: { password?: string; email?: string } = {}) {
  const id = randomUUID();
  const email = options.email ?? `auth-${id}@example.invalid`;
  const fullName = "Auth integration test";
  const password = options.password ?? "Correct-Horse-123!";
  const passwordHash = await hashPassword(password);
  await appPool.query(`
    INSERT INTO public.users (id, full_name, email, password_hash)
    VALUES ($1, $2, $3, $4)
  `, [id, fullName, email, passwordHash]);
  testUserIds.push(id);
  return { id, email, password, fullName };
}

test("wrong passwords return the same generic failure for known and unknown emails", async () => {
  const user = await createTestUser();
  const csrfToken = createOpaqueToken();
  const missingEmail = `missing-${randomUUID()}@example.invalid`;
  const known = await signIn(makeRequest("/api/auth/sign-in", {
    method: "POST", body: { email: user.email, password: "wrong-password-value" }, csrfToken, ip: "198.51.100.31",
  }));
  const unknown = await signIn(makeRequest("/api/auth/sign-in", {
    method: "POST", body: { email: missingEmail, password: "wrong-password-value" }, csrfToken, ip: "198.51.100.32",
  }));
  assert.equal(known.status, 401);
  assert.equal(unknown.status, 401);
  assert.deepEqual(await known.json(), await unknown.json());
  rateHashes.push(
    createHash("sha256").update(user.email.toLowerCase()).digest(), createHash("sha256").update("198.51.100.31").digest(),
    createHash("sha256").update(missingEmail.toLowerCase()).digest(), createHash("sha256").update("198.51.100.32").digest(),
  );
});

test("failed sign-ins trigger email and IP backoff", async () => {
  const user = await createTestUser();
  const csrfToken = createOpaqueToken();
  const ip = "198.51.100.41";
  let lastResponse: Response | undefined;
  for (let attempt = 0; attempt < 5; attempt++) {
    lastResponse = await signIn(makeRequest("/api/auth/sign-in", {
      method: "POST", body: { email: user.email, password: "wrong-password-value" }, csrfToken, ip,
    }));
  }
  assert.equal(lastResponse?.status, 429);
  assert.ok(lastResponse);
  const result = await lastResponse.json() as { error?: string };
  assert.match(result.error ?? "", /incorrect|temporarily unavailable/i);
  rateHashes.push(createHash("sha256").update(user.email.toLowerCase()).digest(), createHash("sha256").update(ip).digest());
});

test("sign-in sets an expiring HTTP-only Lax secure session cookie", async () => {
  const user = await createTestUser();
  const csrfToken = createOpaqueToken();
  const response = await signIn(makeRequest("/api/auth/sign-in", {
    method: "POST", body: { email: user.email, password: user.password }, csrfToken, ip: "198.51.100.51",
  }));
  assert.equal(response.status, 200);
  const cookies = response.headers.getSetCookie();
  const sessionCookie = cookies.find((cookie) => cookie.startsWith(`${SESSION_COOKIE}=`));
  const csrfCookie = cookies.find((cookie) => cookie.startsWith(`${CSRF_COOKIE}=`));
  assert.ok(sessionCookie);
  assert.match(sessionCookie, /HttpOnly/i);
  assert.match(sessionCookie, /SameSite=Lax/i);
  assert.match(sessionCookie, /Secure/i);
  assert.match(sessionCookie, /Max-Age=\d+/i);
  assert.ok(csrfCookie);
  assert.doesNotMatch(csrfCookie, /HttpOnly/i);
  assert.match(csrfCookie, /SameSite=Lax/i);
  rateHashes.push(createHash("sha256").update(user.email.toLowerCase()).digest(), createHash("sha256").update("198.51.100.51").digest());
});

test("an unauthenticated request receives 401", async () => {
  const response = await authMe(makeRequest("/api/auth/me"));
  assert.equal(response.status, 401);
  const sqlResponse = await runSql(makeRequest("/api/sql", { method: "POST", body: { sql: "CREATE TABLE public.should_not_run (id integer)", projectId: randomUUID() } }));
  assert.equal(sqlResponse.status, 401);
});

test("a user cannot open another user's project", async () => {
  const userA = await createTestUser();
  const userB = await createTestUser();
  const organizationId = randomUUID();
  const projectId = randomUUID();
  testOrganizationIds.push(organizationId);
  testProjectIds.push(projectId);
  await appPool.query("INSERT INTO public.organizations (id, name, slug) VALUES ($1, 'Private test organization', $2)", [organizationId, `private-${organizationId.slice(0, 8)}`]);
  await appPool.query("INSERT INTO public.memberships (organization_id, user_id, role) VALUES ($1, $2, 'owner')", [organizationId, userB.id]);
  await appPool.query("INSERT INTO public.projects (id, organization_id, name, slug) VALUES ($1, $2, 'Private test project', $3)", [projectId, organizationId, `private-${projectId.slice(0, 8)}`]);

  const session = await issueSession(userA.id, makeRequest("/api/test"));
  const response = await projectGet(makeRequest(`/api/projects/${projectId}`, {
    cookie: `${SESSION_COOKIE}=${session.sessionToken}; ${CSRF_COOKIE}=${session.csrfToken}`,
  }), { params: Promise.resolve({ projectId }) });
  assert.equal(response.status, 404);
});

after(async () => {
  const root = path.resolve(process.cwd(), "..");
  const env = Object.fromEntries(fs.readFileSync(path.join(root, ".env"), "utf8").split(/\r?\n/)
    .map((line) => line.trim()).filter((line) => line && !line.startsWith("#") && line.includes("="))
    .map((line) => { const i = line.indexOf("="); return [line.slice(0, i).trim(), line.slice(i + 1).trim()]; }));
  const owner = new pg.Pool({ host: "127.0.0.1", port: Number(env.POSTGRES_PORT), database: env.CONSOLE_DB, user: env.CONSOLE_OWNER_USER, password: env.CONSOLE_OWNER_PASSWORD, max: 1 });
  try {
    for (const subjectHash of rateHashes) await owner.query("DELETE FROM public.login_rate_limits WHERE subject_hash = $1", [subjectHash]);
    if (testUserIds.length) {
      await owner.query("DELETE FROM public.audit_log WHERE actor_user_id = ANY($1::uuid[]) OR target_id = ANY($1::uuid[])", [testUserIds]);
      await owner.query("DELETE FROM public.sessions WHERE user_id = ANY($1::uuid[])", [testUserIds]);
    }
    if (testProjectIds.length) await owner.query("DELETE FROM public.projects WHERE id = ANY($1::uuid[])", [testProjectIds]);
    if (testOrganizationIds.length) await owner.query("DELETE FROM public.memberships WHERE organization_id = ANY($1::uuid[])", [testOrganizationIds]);
    if (testOrganizationIds.length) await owner.query("DELETE FROM public.organizations WHERE id = ANY($1::uuid[])", [testOrganizationIds]);
    if (testUserIds.length) await owner.query("DELETE FROM public.users WHERE id = ANY($1::uuid[])", [testUserIds]);
  } finally {
    await owner.end();
    await appPool.end();
  }
});
