import { randomUUID } from "node:crypto";
import { authErrorResponse, getSession, requireOrganizationAccess, requireUser, verifyCsrf } from "@/lib/auth";
import { getConsolePool } from "@/lib/console-database";

function makeSlug(name: string): string {
  const base = name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 96) || "project";
  return `${base}-${randomUUID().slice(0, 8)}`;
}

export async function POST(request: Request) {
  try {
    const session = await getSession(request);
    const user = await requireUser(request);
    if (!session || !await verifyCsrf(request, session)) return Response.json({ error: "Refresh the page and try again." }, { status: 403 });
    const body = await request.json() as {
      organizationId?: unknown; name?: unknown; region?: unknown; plan?: unknown;
      dataApi?: unknown; autoApi?: unknown; autoRls?: unknown;
    };
    const organizationId = typeof body.organizationId === "string" ? body.organizationId : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    if (!name || name.length > 120) return Response.json({ error: "Enter a project name using 1 to 120 characters." }, { status: 400 });
    const { organization, role } = await requireOrganizationAccess(organizationId, request);
    if (role !== "owner" && role !== "admin") return Response.json({ error: "You cannot create projects in this organization." }, { status: 403 });

    const id = randomUUID();
    const slug = makeSlug(name);
    const region = new Set(["us-east", "us-west", "eu-west", "ap-southeast"]).has(String(body.region)) ? String(body.region) : "us-east";
    const plan = body.plan === "pro" ? "pro" : "free";
    const client = await getConsolePool().connect();
    let project;
    try {
      await client.query("BEGIN");
      const result = await client.query<{
        id: string; organization_id: string; name: string; slug: string; status: string; region: string; plan: string;
      }>(`
        INSERT INTO public.projects (id, organization_id, name, slug, region, plan, data_api_enabled, auto_api, auto_rls)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING id, organization_id, name, slug, status, region, plan
      `, [id, organization.id, name, slug, region, plan, body.dataApi === true, body.autoApi === true, body.autoRls === true]);
      await client.query("INSERT INTO public.audit_log (actor_user_id, action, target_type, target_id) VALUES ($1, 'project.create', 'project', $2)", [user.id, id]);
      await client.query("COMMIT");
      project = result.rows[0];
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
    return Response.json({ project: { id: project.id, organizationId: project.organization_id, name: project.name, slug: project.slug, status: project.status, region: project.region, plan: project.plan } }, { status: 201 });
  } catch (error) {
    if (error instanceof SyntaxError) return Response.json({ error: "Send valid project details." }, { status: 400 });
    return authErrorResponse(error);
  }
}
