import { getLocalDatabasePool, isLocalEditorRequest } from "@/lib/local-database";
import { authErrorResponse, getSession, requireAdmin, requireProjectAccess, verifyCsrf } from "@/lib/auth";
import { isEnabled } from "@/lib/console-database";
import type { PoolClient } from "pg";

function allowedCreateTable(sql: string): { statement: string; tableName: string } | null {
  const statement = sql.trim().replace(/;\s*$/, "");
  if (!statement || statement.length > 20000 || /;|--|\/\*|\*\//.test(statement)) return null;
  const match = statement.match(/^CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?public\.([a-z_][a-z0-9_]*)\s*\([\s\S]+\)$/i);
  if (!match) return null;
  return { statement, tableName: match[1] };
}

export async function POST(request: Request) {
  try {
    await requireAdmin(request);
  } catch (error) {
    return authErrorResponse(error);
  }
  if (process.env.NODE_ENV !== "development" || !isLocalEditorRequest(request, true)) {
    return Response.json({ error: "SQL execution is only available from the local development site." }, { status: 403 });
  }
  const session = await getSession(request);
  if (!isEnabled("ENABLE_SQL_EDITOR")) {
    return Response.json({ error: "The SQL Editor is disabled by server configuration." }, { status: 403 });
  }
  if (!session || !await verifyCsrf(request, session)) {
    return Response.json({ error: "Refresh the page and try again." }, { status: 403 });
  }

  let payload: { sql?: unknown; projectId?: unknown };
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Send SQL in the request body." }, { status: 400 });
  }

  if (typeof payload.sql !== "string") {
    return Response.json({ error: "Enter a SQL statement." }, { status: 400 });
  }
  if (typeof payload.projectId !== "string") return Response.json({ error: "Project not found." }, { status: 404 });
  try {
    await requireProjectAccess(payload.projectId, request);
  } catch (error) {
    return authErrorResponse(error);
  }
  const allowed = allowedCreateTable(payload.sql);
  if (!allowed) {
    return Response.json(
      { error: "For now, run one CREATE TABLE statement in the public schema. Comments and multiple statements are disabled." },
      { status: 400 },
    );
  }

  let client: PoolClient | undefined;
  try {
    client = await getLocalDatabasePool().connect();
    await client.query("BEGIN");
    await client.query("SET LOCAL statement_timeout = '5s'");
    const result = await client.query(allowed.statement);
    await client.query("COMMIT");
    return Response.json({
      command: result.command,
      tableName: allowed.tableName,
      message: `Table ${allowed.tableName} created.`,
      connected: true,
    });
  } catch (error) {
    if (client) {
      try {
        await client.query("ROLLBACK");
      } catch {
        // The connection may already have been closed.
      }
    }
    const message = error instanceof Error ? error.message : "The SQL statement failed.";
    return Response.json({ error: message, connected: Boolean(client) }, { status: client ? 400 : 503 });
  } finally {
    client?.release();
  }
}
