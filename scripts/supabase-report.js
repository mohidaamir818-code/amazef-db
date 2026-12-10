import fs from "node:fs";
import path from "node:path";
import pg from "pg";

const root = path.resolve(import.meta.dirname, "..");
const reportFile = path.join(root, "docs", "supabase-report.md");
const caFile = path.join(root, "scripts", "certs", "supabase-prod-ca-2021.crt");

const sectionNames = [
  "Postgres version and database size",
  "Extensions",
  "Public tables and RLS status",
  "Public columns",
  "Public constraints",
  "Public indexes",
  "RLS policies",
  "Functions and RPCs",
  "Triggers",
  "Views",
  "Enums",
  "Supabase dependencies and grants",
  "Supabase Auth user count",
  "Supabase Auth providers",
  "Storage buckets",
  "Realtime publications",
  "pg_cron jobs",
];

function readEnvFile() {
  const contents = fs.readFileSync(path.join(root, ".env"), "utf8");
  const values = {};
  for (const rawLine of contents.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const separator = line.indexOf("=");
    if (separator < 1) continue;
    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    values[key] = value;
  }
  return values;
}

function redactText(value) {
  return String(value ?? "")
    .replace(/(?:postgres(?:ql)?:\/\/)[^\s'"<>]+/gi, "[connection string redacted]")
    .replace(/password authentication failed for user\s+["']?[^\s"']+["']?/gi, "password authentication failed for user [redacted]")
    .replace(/\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/gi, "[email redacted]")
    .replace(/\b[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\b/gi, "[identifier redacted]")
    .replace(/\beyJ[A-Za-z0-9_-]{20,}\b/g, "[token redacted]")
    .replace(/\b(?:sb_secret_|sb_publishable_|service_role_)[A-Za-z0-9_-]{8,}\b/gi, "[key redacted]")
    .replace(/\bBearer\s+[A-Za-z0-9._~+\/-]+=*/gi, "Bearer [token redacted]")
    .replace(/\b(password|passwd|secret|token|api[_-]?key)\s*[:=]\s*[^\s,;]+/gi, "$1=[redacted]")
    .replace(/'(?:''|[^'])*'/g, "'[literal redacted]'")
    .replace(/\b[A-Za-z0-9_-]{32,}\b/g, "[long value redacted]")
    .replace(/\b(?:\+?\d[\d .()-]{8,}\d)\b/g, "[number redacted]")
    .replace(/[\r\n]+/g, " ")
    .slice(0, 300)
    .trim();
}

function safeCell(value) {
  return redactText(value).replaceAll("|", "\\|");
}

function asPgArray(value) {
  if (Array.isArray(value)) return value;
  if (typeof value !== "string") return [];
  if (!value.startsWith("{") || !value.endsWith("}")) return [value];
  const result = [];
  let current = "";
  let quoted = false;
  let escaped = false;
  for (const character of value.slice(1, -1)) {
    if (escaped) {
      current += character;
      escaped = false;
    } else if (character === "\\") {
      escaped = true;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (character === "," && !quoted) {
      result.push(current === "NULL" ? null : current);
      current = "";
    } else {
      current += character;
    }
  }
  if (current || value !== "{}") result.push(current === "NULL" ? null : current);
  return result;
}

function markdownTable(headers, rows) {
  if (!rows.length) return "_None found._\n";
  const head = `| ${headers.map(safeCell).join(" | ")} |`;
  const rule = `| ${headers.map(() => "---").join(" | ")} |`;
  const body = rows.map((row) => `| ${row.map(safeCell).join(" | ")} |`).join("\n");
  return `${head}\n${rule}\n${body}\n`;
}

function pgCode(error) {
  const raw = error && typeof error === "object" && "code" in error ? String(error.code) : "UNKNOWN";
  return /^[A-Z0-9_]{1,32}$/.test(raw) ? raw : "UNKNOWN";
}

function oneLineReason(error) {
  if (!(error instanceof Error)) return "Unknown database error.";
  const message = redactText(error.message);
  return message || "Database section unavailable.";
}

function makeFailure(code, reason) {
  const error = new Error(reason);
  error.code = code;
  return error;
}

async function inReadOnlyTransaction(client, querySection) {
  let open = false;
  try {
    await client.query("BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY");
    open = true;
    await client.query("SET LOCAL statement_timeout = '30s'");
    const value = await querySection();
    await client.query("COMMIT");
    open = false;
    return { available: true, value };
  } catch (error) {
    if (open) await client.query("ROLLBACK").catch(() => {});
    return { available: false, code: pgCode(error), reason: oneLineReason(error) };
  }
}

function codeLabel(code) {
  return /^[0-9A-Z]{5}$/.test(code) ? `SQLSTATE ${code}` : `driver code ${code}`;
}

function printFailure(name, failure) {
  const code = failure.code ?? "UNKNOWN";
  const reason = oneLineReason(failure.reason instanceof Error ? failure.reason : new Error(failure.reason ?? "Section unavailable."));
  console.error(`[supabase-report] section=${safeCell(name)} err.code=${safeCell(code)} message=${reason}`);
}

async function main() {
  let connectionUrl;
  try {
    connectionUrl = readEnvFile().SUPABASE_DB_URL;
  } catch {
    throw new Error("Could not read .env; set SUPABASE_DB_URL before running the report.");
  }
  if (!connectionUrl) throw new Error("SUPABASE_DB_URL is empty or missing in .env.");
  try {
    const parsed = new URL(connectionUrl);
    if (parsed.protocol !== "postgres:" && parsed.protocol !== "postgresql:") throw new Error("invalid scheme");
  } catch {
    throw new Error("SUPABASE_DB_URL is not a valid PostgreSQL URL; its value was not printed.");
  }

  const client = new pg.Client({
    connectionString: connectionUrl,
    ssl: { ca: fs.readFileSync(caFile, "utf8"), rejectUnauthorized: true },
    connectionTimeoutMillis: 10000,
    query_timeout: 35000,
    application_name: "supabase-readonly-discovery",
  });

  const sections = new Map();
  let connected = false;
  try {
    try {
      await client.connect();
      connected = true;
    } catch (error) {
      const failure = { code: pgCode(error), reason: oneLineReason(error) };
      console.error(`[supabase-report] section=connection err.code=${failure.code} message=${failure.reason}`);
      for (const name of sectionNames) sections.set(name, { available: false, ...failure });
    }

    const runSection = async (name, querySection) => {
      if (!connected) return;
      const result = await inReadOnlyTransaction(client, querySection);
      sections.set(name, result);
      if (!result.available) printFailure(name, result);
    };

    if (connected) {
      await runSection("Postgres version and database size", async () => {
        const { rows } = await client.query("SELECT current_setting('server_version') AS version, pg_size_pretty(pg_database_size(current_database())) AS database_size");
        return rows;
      });
      await runSection("Extensions", async () => {
        const { rows } = await client.query(`
          SELECT e.extname, e.extversion, n.nspname AS schema_name, obj_description(e.oid, 'pg_extension') AS description
          FROM pg_extension e JOIN pg_namespace n ON n.oid = e.extnamespace
          ORDER BY e.extname
        `);
        return rows;
      });
      await runSection("Public tables and RLS status", async () => {
        const { rows } = await client.query(`
          SELECT c.relname AS table_name, c.reltuples::bigint AS estimated_rows,
            pg_size_pretty(pg_total_relation_size(c.oid)) AS total_size,
            c.relrowsecurity AS rls_enabled, c.relforcerowsecurity AS rls_forced
          FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
          WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p')
          ORDER BY c.relname
        `);
        return rows;
      });
      await runSection("Public columns", async () => {
        const { rows } = await client.query(`
          SELECT table_name, ordinal_position, column_name,
            CASE WHEN data_type = 'USER-DEFINED' THEN udt_name ELSE data_type END AS type_name,
            is_nullable, is_identity, is_generated
          FROM information_schema.columns WHERE table_schema = 'public'
          ORDER BY table_name, ordinal_position
        `);
        return rows;
      });
      await runSection("Public constraints", async () => {
        const { rows } = await client.query(`
          SELECT t.relname AS table_name, c.conname AS constraint_name,
            CASE c.contype WHEN 'p' THEN 'PRIMARY KEY' WHEN 'f' THEN 'FOREIGN KEY'
              WHEN 'u' THEN 'UNIQUE' WHEN 'c' THEN 'CHECK' WHEN 'x' THEN 'EXCLUDE' ELSE c.contype::text END AS kind,
            pg_get_constraintdef(c.oid, true) AS definition,
            rn.nspname AS referenced_schema, rt.relname AS referenced_table,
            CASE WHEN c.confdeltype = 'c' THEN 'CASCADE' WHEN c.confdeltype = 'n' THEN 'SET NULL'
              WHEN c.confdeltype = 'd' THEN 'SET DEFAULT' WHEN c.confdeltype = 'r' THEN 'RESTRICT' ELSE 'NO ACTION' END AS on_delete
          FROM pg_constraint c JOIN pg_class t ON t.oid = c.conrelid JOIN pg_namespace tn ON tn.oid = t.relnamespace
          LEFT JOIN pg_class rt ON rt.oid = c.confrelid LEFT JOIN pg_namespace rn ON rn.oid = rt.relnamespace
          WHERE tn.nspname = 'public' ORDER BY t.relname, c.conname
        `);
        return rows;
      });
      await runSection("Public indexes", async () => {
        const { rows } = await client.query("SELECT tablename AS table_name, indexname, indexdef FROM pg_indexes WHERE schemaname = 'public' ORDER BY tablename, indexname");
        return rows;
      });
      await runSection("RLS policies", async () => {
        const { rows } = await client.query(`
          SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
          FROM pg_policies WHERE schemaname = 'public' ORDER BY tablename, policyname
        `);
        return rows;
      });
      await runSection("Functions and RPCs", async () => {
        const { rows } = await client.query(`
          SELECT n.nspname AS schema_name, p.proname AS function_name,
            pg_get_function_identity_arguments(p.oid) AS arguments,
            pg_get_function_result(p.oid) AS result_type, l.lanname AS language,
            p.prokind, p.prosecdef AS security_definer, p.provolatile AS volatility,
            p.proconfig, p.prosrc AS source
          FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace JOIN pg_language l ON l.oid = p.prolang
          WHERE n.nspname = 'public' AND p.prokind IN ('f', 'p') ORDER BY p.proname, arguments
        `);
        return rows;
      });
      await runSection("Triggers", async () => {
        const { rows } = await client.query(`
          SELECT c.relname AS table_name, t.tgname AS trigger_name, pg_get_triggerdef(t.oid, true) AS definition,
            pn.nspname || '.' || p.proname AS function_name
          FROM pg_trigger t JOIN pg_class c ON c.oid = t.tgrelid JOIN pg_namespace n ON n.oid = c.relnamespace
          JOIN pg_proc p ON p.oid = t.tgfoid JOIN pg_namespace pn ON pn.oid = p.pronamespace
          WHERE n.nspname = 'public' AND NOT t.tgisinternal ORDER BY c.relname, t.tgname
        `);
        return rows;
      });
      await runSection("Views", async () => {
        const { rows } = await client.query(`
          SELECT c.relname AS view_name, c.relkind = 'm' AS materialized, pg_get_viewdef(c.oid, true) AS definition
          FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
          WHERE n.nspname = 'public' AND c.relkind IN ('v', 'm') ORDER BY c.relname
        `);
        return rows;
      });
      await runSection("Enums", async () => {
        const { rows } = await client.query(`
          SELECT n.nspname AS schema_name, t.typname AS enum_name, array_agg(e.enumlabel ORDER BY e.enumsortorder) AS labels
          FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace JOIN pg_enum e ON e.enumtypid = t.oid
          WHERE n.nspname = 'public' GROUP BY n.nspname, t.typname ORDER BY t.typname
        `);
        return rows;
      });
      await runSection("Supabase dependencies and grants", async () => {
        const roles = await client.query(`
            SELECT r.rolname AS role_name,
              has_schema_privilege(r.rolname, 'public', 'USAGE') AS public_schema_usage,
              has_schema_privilege(r.rolname, 'public', 'CREATE') AS public_schema_create
            FROM pg_roles r WHERE r.rolname IN ('anon', 'authenticated', 'service_role') ORDER BY r.rolname
          `);
        const grants = await client.query(`
            SELECT grantee AS role_name, table_name AS object_name, 'TABLE/VIEW' AS object_type, privilege_type
            FROM information_schema.role_table_grants
            WHERE table_schema = 'public' AND grantee IN ('anon', 'authenticated', 'service_role')
            UNION ALL
            SELECT grantee AS role_name, routine_name AS object_name, 'FUNCTION' AS object_type, privilege_type
            FROM information_schema.role_routine_grants
            WHERE specific_schema = 'public' AND grantee IN ('anon', 'authenticated', 'service_role')
            ORDER BY role_name, object_type, object_name, privilege_type
          `);
        const sequenceGrants = await client.query(`
            SELECT r.rolname AS role_name, n.nspname || '.' || c.relname AS object_name, p.privilege_type
            FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace CROSS JOIN pg_roles r
            CROSS JOIN (VALUES ('USAGE'), ('SELECT'), ('UPDATE')) AS p(privilege_type)
            WHERE c.relkind = 'S' AND n.nspname = 'public'
              AND r.rolname IN ('anon', 'authenticated', 'service_role')
              AND has_sequence_privilege(r.rolname, c.oid, p.privilege_type)
            ORDER BY r.rolname, object_name, p.privilege_type
          `);
        const authRefs = await client.query(`
            SELECT tn.nspname || '.' || t.relname || '.' || c.conname AS object_name
            FROM pg_constraint c JOIN pg_class t ON t.oid = c.conrelid JOIN pg_namespace tn ON tn.oid = t.relnamespace
            WHERE c.contype = 'f' AND c.confrelid = to_regclass('auth.users') ORDER BY object_name
          `);
        const defaults = await client.query("SELECT table_name, column_name, column_default FROM information_schema.columns WHERE table_schema = 'public' AND column_default IS NOT NULL");
        return { roles: roles.rows, grants: grants.rows, sequenceGrants: sequenceGrants.rows, authRefs: authRefs.rows, defaults: defaults.rows };
      });
      await runSection("Supabase Auth user count", async () => {
        const exists = await client.query("SELECT to_regclass('auth.users') IS NOT NULL AS present");
        if (!exists.rows[0].present) throw makeFailure("42P01", "auth.users is absent or inaccessible.");
        const result = await client.query("SELECT count(*)::bigint AS count FROM auth.users");
        return result.rows;
      });
      await runSection("Supabase Auth providers", async () => {
        const exists = await client.query("SELECT to_regclass('auth.identities') IS NOT NULL AS present");
        if (!exists.rows[0].present) throw makeFailure("42P01", "auth.identities is absent or inaccessible.");
        const result = await client.query("SELECT provider, count(*)::bigint AS identity_count FROM auth.identities GROUP BY provider ORDER BY provider");
        return result.rows;
      });
      await runSection("Storage buckets", async () => {
        const exists = await client.query("SELECT to_regclass('storage.buckets') IS NOT NULL AS buckets, to_regclass('storage.objects') IS NOT NULL AS objects");
        if (!exists.rows[0].buckets || !exists.rows[0].objects) throw makeFailure("42P01", "storage.buckets or storage.objects is absent.");
        const result = await client.query(`
          SELECT b.name, b.public, count(o.id)::bigint AS object_count,
            coalesce(sum(CASE WHEN o.metadata->>'size' ~ '^[0-9]+$' THEN (o.metadata->>'size')::bigint ELSE 0 END), 0)::bigint AS bytes
          FROM storage.buckets b LEFT JOIN storage.objects o ON o.bucket_id = b.id
          GROUP BY b.id, b.name, b.public ORDER BY b.name
        `);
        return result.rows;
      });
      await runSection("Realtime publications", async () => {
        const { rows } = await client.query(`
          SELECT p.pubname AS publication_name, pt.schemaname, pt.tablename
          FROM pg_publication p LEFT JOIN pg_publication_tables pt ON pt.pubname = p.pubname
          ORDER BY p.pubname, pt.schemaname, pt.tablename
        `);
        return rows;
      });
      await runSection("pg_cron jobs", async () => {
        const availability = await client.query(`
          SELECT EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') AS extension_present,
            EXISTS (SELECT 1 FROM pg_namespace WHERE nspname = 'cron') AS schema_present,
            to_regclass('cron.job') IS NOT NULL AS job_relation_present
        `);
        const state = availability.rows[0];
        if (!state.extension_present || !state.schema_present || !state.job_relation_present) {
          throw makeFailure("42P01", "pg_cron extension, cron schema, or cron.job is not installed.");
        }
        const result = await client.query(`
          SELECT jobid, schedule, database AS database_name, username, active, command
          FROM cron.job ORDER BY jobid
        `);
        return result.rows;
      });
    }
  } finally {
    await client.end().catch(() => {});
  }

  const getRows = (name) => sections.get(name)?.available ? sections.get(name).value : [];
  const failAll = sections.size === 0;
  if (failAll) {
    for (const name of sectionNames) sections.set(name, { available: false, code: "UNKNOWN", reason: "Database connection was unavailable." });
  }

  const lines = [];
  const add = (...items) => lines.push(...items);
  const sectionHeading = (name) => add(`## ${name}`, "");
  const sectionFailure = (name) => {
    const result = sections.get(name);
    if (!result?.available) return `unavailable — ${safeCell(codeLabel(result?.code ?? "UNKNOWN"))} — ${safeCell(result?.reason ?? "No section result.")}`;
    return null;
  };
  const sectionTable = (name, headers, rows, mapper) => {
    sectionHeading(name);
    const failure = sectionFailure(name);
    add(failure ?? markdownTable(headers, rows.map(mapper)));
  };

  add("# Supabase database discovery report", "", `Generated: ${new Date().toISOString()}`, "", "## Safety and scope", "", "- TLS certificate verification is enabled.", "- All database queries run in separate `REPEATABLE READ READ ONLY` transactions with a statement timeout.", "- No application row contents, emails, password hashes, auth identities, or storage object names are exported.", "- Public table row counts use PostgreSQL planner estimates (`pg_class.reltuples`) to avoid full table scans.", "- String literals in SQL metadata are redacted; function bodies are not emitted.", "");

  sectionHeading("Postgres version and database size");
  const serverFailure = sectionFailure("Postgres version and database size");
  if (serverFailure) add(serverFailure);
  else {
    const server = getRows("Postgres version and database size")[0] ?? {};
    add(`- PostgreSQL version: ${safeCell(server.version)}`, `- Database size: ${safeCell(server.database_size)}`);
  }

  sectionTable("Extensions", ["Extension", "Version", "Schema", "Description"], getRows("Extensions"), (r) => [r.extname, r.extversion, r.schema_name, r.description ?? ""]);
  sectionTable("Public tables and RLS status", ["Table", "Estimated rows", "Total size", "RLS enabled", "RLS forced"], getRows("Public tables and RLS status"), (r) => [r.table_name, r.estimated_rows < 0 ? "unknown" : Number(r.estimated_rows).toLocaleString("en-US"), r.total_size, r.rls_enabled, r.rls_forced]);
  sectionTable("Public columns", ["Table", "Ordinal", "Column", "Type", "Nullable", "Identity", "Generated"], getRows("Public columns"), (r) => [r.table_name, r.ordinal_position, r.column_name, r.type_name, r.is_nullable, r.is_identity, r.is_generated]);
  sectionTable("Public constraints", ["Table", "Name", "Type", "Definition", "References", "On delete"], getRows("Public constraints"), (r) => [r.table_name, r.constraint_name, r.kind, r.definition, r.referenced_table ? `${r.referenced_schema}.${r.referenced_table}` : "", r.on_delete]);
  sectionTable("Public indexes", ["Table", "Index", "Definition"], getRows("Public indexes"), (r) => [r.table_name, r.indexname, r.indexdef]);
  sectionTable("RLS policies", ["Table", "Policy", "Command", "Permissive", "Roles", "USING expression", "WITH CHECK expression"], getRows("RLS policies"), (r) => [r.tablename, r.policyname, r.cmd, r.permissive, asPgArray(r.roles).join(", "), r.qual ?? "", r.with_check ?? ""]);
  sectionTable("Functions and RPCs", ["Function", "Arguments", "Returns", "Language", "Kind", "Security definer", "Volatility", "Pinned search_path"], getRows("Functions and RPCs"), (r) => [`${r.schema_name}.${r.function_name}`, r.arguments, r.result_type, r.language, r.prokind === "p" ? "procedure" : "function/RPC", r.security_definer, r.volatility, asPgArray(r.proconfig).some((setting) => setting?.toLowerCase().startsWith("search_path="))]);
  sectionTable("Triggers", ["Table", "Trigger", "Function", "Definition"], getRows("Triggers"), (r) => [r.table_name, r.trigger_name, r.function_name, r.definition]);
  sectionTable("Views", ["View", "Materialized", "Definition"], getRows("Views"), (r) => [r.view_name, r.materialized, r.definition]);
  sectionTable("Enums", ["Type", "Labels"], getRows("Enums"), (r) => [`${r.schema_name}.${r.enum_name}`, asPgArray(r.labels).join(", ")]);

  sectionHeading("Supabase dependencies and grants");
  const dependenciesFailure = sectionFailure("Supabase dependencies and grants");
  if (dependenciesFailure) add(dependenciesFailure);
  else {
    const data = getRows("Supabase dependencies and grants");
    const dependencies = [];
    const inspect = (objectName, source) => {
      const refs = [];
      if (/\bauth\s*\.\s*uid\s*\(/i.test(source ?? "")) refs.push("auth.uid()");
      if (/\bauth\s*\.\s*jwt\s*\(/i.test(source ?? "")) refs.push("auth.jwt()");
      if (/\bauth\s*\.\s*users\b/i.test(source ?? "")) refs.push("auth.users");
      if (refs.length) dependencies.push([objectName, [...new Set(refs)].join(", ")]);
    };
    for (const r of data.authRefs) dependencies.push([r.object_name, "foreign key to auth.users"]);
    for (const r of getRows("Functions and RPCs")) inspect(`function public.${r.function_name}(${r.arguments})`, r.source);
    for (const r of getRows("Views")) inspect(`view public.${r.view_name}`, r.definition);
    for (const r of getRows("RLS policies")) inspect(`policy public.${r.tablename}.${r.policyname}`, `${r.qual ?? ""} ${r.with_check ?? ""}`);
    for (const r of getRows("Triggers")) inspect(`trigger public.${r.table_name}.${r.trigger_name}`, r.definition);
    for (const r of data.defaults) inspect(`default public.${r.table_name}.${r.column_name}`, r.column_default);
    add("### auth.uid(), auth.jwt(), auth.users references", "", markdownTable(["Object", "Reference"], dependencies), "### Supabase role presence and public-schema grants", "", markdownTable(["Role", "Exists", "Schema USAGE", "Schema CREATE"], ["anon", "authenticated", "service_role"].map((role) => {
      const found = data.roles.find((r) => r.role_name === role);
      return [role, Boolean(found), found?.public_schema_usage ?? false, found?.public_schema_create ?? false];
    })), "### Table, view, function, and sequence grants", "", markdownTable(["Role", "Object", "Type", "Privilege"], [
      ...data.grants.map((r) => [r.role_name, r.object_name, r.object_type, r.privilege_type]),
      ...data.sequenceGrants.map((r) => [r.role_name, r.object_name, "SEQUENCE", r.privilege_type]),
    ]));
  }

  sectionTable("Supabase Auth user count", ["Count"], getRows("Supabase Auth user count"), (r) => [Number(r.count).toLocaleString("en-US")]);
  sectionTable("Supabase Auth providers", ["Provider", "Identity count"], getRows("Supabase Auth providers"), (r) => [r.provider, Number(r.identity_count).toLocaleString("en-US")]);
  sectionTable("Storage buckets", ["Bucket", "Public", "Object count", "Total bytes"], getRows("Storage buckets"), (r) => [r.name, r.public, Number(r.object_count).toLocaleString("en-US"), Number(r.bytes).toLocaleString("en-US")]);
  sectionTable("Realtime publications", ["Publication", "Schema", "Table"], getRows("Realtime publications"), (r) => [r.publication_name, r.schemaname ?? "", r.tablename ?? ""]);
  sectionTable("pg_cron jobs", ["Job ID", "Schedule", "Database", "Role", "Active", "Command (literals redacted)"], getRows("pg_cron jobs"), (r) => [r.jobid, r.schedule, r.database_name, r.username, r.active, r.command]);

  sectionHeading("Migration risks");
  const risks = [];
  const tables = getRows("Public tables and RLS status");
  const policies = getRows("RLS policies");
  const constraints = getRows("Public constraints");
  for (const table of tables) {
    if (!table.rls_enabled) risks.push(`RLS is disabled on public.${table.table_name}.`);
    if (table.rls_enabled && !policies.some((policy) => policy.tablename === table.table_name)) risks.push(`RLS is enabled but public.${table.table_name} has no policies; non-owner access may be denied.`);
    if (!constraints.some((constraint) => constraint.table_name === table.table_name && constraint.kind === "PRIMARY KEY")) risks.push(`public.${table.table_name} has no primary key.`);
  }
  const functions = getRows("Functions and RPCs");
  const unpinned = functions.filter((f) => f.security_definer && !asPgArray(f.proconfig).some((setting) => setting?.toLowerCase().startsWith("search_path=")));
  if (unpinned.length) risks.push(`${unpinned.length} SECURITY DEFINER function(s) do not pin search_path.`);
  const grants = getRows("Supabase dependencies and grants")?.grants ?? [];
  const publicGrants = grants.filter((r) => r.role_name === "anon" || r.role_name === "authenticated");
  if (publicGrants.length) risks.push(`anon/authenticated have ${publicGrants.length} direct public table/routine grant(s); review authorization before changing schema.`);
  if (tables.length) risks.push("Public table row counts are planner estimates and may be stale.");
  for (const name of sectionNames) {
    const failure = sectionFailure(name);
    if (failure) risks.push(`${name} could not be inventoried (${safeCell(sections.get(name).code)}); review before planning migrations.`);
  }
  add(risks.length ? risks.map((risk) => `- ${safeCell(risk)}`).join("\n") : "- No structural risks were detected by these catalog checks; this is not a migration safety guarantee.", "");

  fs.mkdirSync(path.dirname(reportFile), { recursive: true });
  fs.writeFileSync(reportFile, `${lines.join("\n")}\n`, "utf8");
  console.log(`Wrote docs/supabase-report.md (${[...sections.values()].filter((r) => r.available).length}/${sectionNames.length} sections available).`);
}

main().catch((error) => {
  const code = pgCode(error);
  const reason = oneLineReason(error);
  console.error(`[supabase-report] err.code=${code} message=${reason}`);
  process.exitCode = 1;
});
