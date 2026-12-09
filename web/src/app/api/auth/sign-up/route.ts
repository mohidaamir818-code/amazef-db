import { appendSessionCookies, authErrorResponse, verifyCsrf } from "@/lib/auth";
import { isEnabled, getConsolePool } from "@/lib/console-database";
import { createAccount, issueSession, validEmail, validPassword, writeAudit } from "@/lib/auth-service";

export async function POST(request: Request) {
  try {
    if (!await verifyCsrf(request)) return Response.json({ error: "Refresh the page and try again." }, { status: 403 });
    if (!isEnabled("ALLOW_SIGNUP")) return Response.json({ error: "Public account creation is disabled." }, { status: 403 });
    const body = await request.json() as { name?: unknown; email?: unknown; password?: unknown; confirm?: unknown };
    const fullName = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const confirm = typeof body.confirm === "string" ? body.confirm : "";
    if (!fullName || fullName.length > 80 || !validEmail(email) || !validPassword(password) || password !== confirm) {
      return Response.json({ error: "Check your details. Passwords must match and be at least 12 characters." }, { status: 400 });
    }

    const user = await createAccount({ email, password, fullName });
    await writeAudit({ actorUserId: user.id, action: "auth.sign_up", targetType: "user", targetId: user.id });
    const session = await issueSession(user.id, request);
    const response = Response.json({ user: { id: user.id, email: user.email, fullName: user.fullName } }, { status: 201 });
    appendSessionCookies(response, session.sessionToken, session.csrfToken, session.expiresAt);
    return response;
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "23505") {
      return Response.json({ error: "Unable to create an account with those details." }, { status: 400 });
    }
    if (error instanceof SyntaxError) return Response.json({ error: "Send valid account details." }, { status: 400 });
    try { await getConsolePool().query("SELECT 1"); } catch {
      return Response.json({ error: "Account service is temporarily unavailable." }, { status: 503 });
    }
    return authErrorResponse(error);
  }
}
