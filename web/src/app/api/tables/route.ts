import { getLocalDatabasePool, isLocalEditorRequest } from "@/lib/local-database";
import { authErrorResponse, requireProjectAccess } from "@/lib/auth";

type ColumnRow = {
  table_name: string;
  column_name: string;
  data_type: string;
  is_nullable: "YES" | "NO";
  primary_key: boolean;
  foreign_key: boolean;
};

export async function GET(request: Request) {
  if (!isLocalEditorRequest(request)) {
    return Response.json({ error: "This local database view is only available on localhost." }, { status: 403 });
  }

  const projectId = new URL(request.url).searchParams.get("projectId") ?? "";
  try {
    await requireProjectAccess(projectId, request);
  } catch (error) {
    return authErrorResponse(error);
  }

  try {
    const pool = getLocalDatabasePool();
    const { rows } = await pool.query<ColumnRow>(`
      SELECT
        c.table_name,
        c.column_name,
        c.data_type,
        c.is_nullable,
        EXISTS (
          SELECT 1
          FROM information_schema.table_constraints tc
          JOIN information_schema.key_column_usage kcu
            ON kcu.constraint_schema = tc.constraint_schema
           AND kcu.constraint_name = tc.constraint_name
           AND kcu.table_schema = tc.table_schema
           AND kcu.table_name = tc.table_name
          WHERE tc.table_schema = c.table_schema
            AND tc.table_name = c.table_name
            AND tc.constraint_type = 'PRIMARY KEY'
            AND kcu.column_name = c.column_name
        ) AS primary_key,
        EXISTS (
          SELECT 1
          FROM information_schema.table_constraints tc
          JOIN information_schema.key_column_usage kcu
            ON kcu.constraint_schema = tc.constraint_schema
           AND kcu.constraint_name = tc.constraint_name
           AND kcu.table_schema = tc.table_schema
           AND kcu.table_name = tc.table_name
          WHERE tc.table_schema = c.table_schema
            AND tc.table_name = c.table_name
            AND tc.constraint_type = 'FOREIGN KEY'
            AND kcu.column_name = c.column_name
        ) AS foreign_key
      FROM information_schema.columns c
      JOIN information_schema.tables t
        ON t.table_schema = c.table_schema AND t.table_name = c.table_name
      WHERE c.table_schema = 'public' AND t.table_type = 'BASE TABLE'
      ORDER BY c.table_name, c.ordinal_position
    `);

    const tables = new Map<string, { name: string; columns: Array<{ name: string; type: string; nullable: boolean; key?: "primary" | "foreign" }> }>();
    for (const row of rows) {
      let table = tables.get(row.table_name);
      if (!table) {
        table = { name: row.table_name, columns: [] };
        tables.set(row.table_name, table);
      }
      table.columns.push({
        name: row.column_name,
        type: row.data_type,
        nullable: row.is_nullable === "YES",
        ...(row.primary_key ? { key: "primary" as const } : row.foreign_key ? { key: "foreign" as const } : {}),
      });
    }

    return Response.json({ tables: Array.from(tables.values()) });
  } catch {
    return Response.json(
      { error: "Could not connect to local PostgreSQL. Start the database and check the project .env file." },
      { status: 503 },
    );
  }
}
