import { randomUUID } from "node:crypto";
import { authErrorResponse, getSession, requireUser, verifyCsrf } from "@/lib/auth";
import { getConsolePool } from "@/lib/console-database";

function makeSlug(name: string): string {
  const base = name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 96) || "workspace";
  return `${base}-${randomUUID().slice(0, 8)}`;
}

export async function POST(request: Request) {
  try {
    const session = await getSession(request);
    const user = await requireUser(request);
    if (!session || !await verifyCsrf(request, session)) return Response.json({ error: "Refresh the page and try again." }, { status: 403 });
    const body = await request.json() as { name?: unknown };
    const name = typeof body.name === "string" ? body.name.trim() : "";
    if (!name || name.length > 120) return Response.json({ error: "Enter an organization name using 1 to 120 characters." }, { status: 400 });

    const id = randomUUID();
    const slug = makeSlug(name);
    const client = await getConsolePool().connect();
    try {
      await client.query("BEGIN");
      await client.query("INSERT INTO public.organizations (id, name, slug) VALUES ($1, $2, $3)", [id, name, slug]);
      await client.query("INSERT INTO public.memberships (organization_id, user_id, role) VALUES ($1, $2, 'owner')", [id, user.id]);
      await client.query("INSERT INTO public.audit_log (actor_user_id, action, target_type, target_id) VALUES ($1, 'organization.create', 'organization', $2)", [user.id, id]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
    return Response.json({ organization: { id, name, slug } }, { status: 201 });
  } catch (error) {
    return authErrorResponse(error);
  }
}
