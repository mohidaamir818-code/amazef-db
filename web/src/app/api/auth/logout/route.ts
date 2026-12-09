import { appendClearedAuthCookies, authErrorResponse, getSession, requireUser, verifyCsrf } from "@/lib/auth";
import { getConsolePool } from "@/lib/console-database";

export async function POST(request: Request) {
  try {
    const user = await requireUser(request);
    const session = await getSession(request);
    if (!session || !await verifyCsrf(request, session)) return Response.json({ error: "Refresh the page and try again." }, { status: 403 });
    const client = await getConsolePool().connect();
    try {
      await client.query("BEGIN");
      await client.query("UPDATE public.sessions SET revoked_at = now() WHERE token_hash = $1 AND revoked_at IS NULL", [session.tokenHash]);
      await client.query("INSERT INTO public.audit_log (actor_user_id, action, target_type, target_id) VALUES ($1, 'auth.sign_out', 'user', $1)", [user.id]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
    const response = Response.json({ ok: true });
    appendClearedAuthCookies(response);
    return response;
  } catch (error) {
    return authErrorResponse(error);
  }
}
