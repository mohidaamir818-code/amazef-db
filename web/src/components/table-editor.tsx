"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Code2,
  Copy,
  Database,
  KeyRound,
  Link2,
  LoaderCircle,
  Plus,
  RefreshCw,
  Search,
  Table2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Logo } from "@/components/logo";

type Column = { name: string; type: string; nullable: boolean; key?: "primary" | "foreign" };
type TableDefinition = { name: string; columns: Column[] };

type TableEditorProps = {
  organization: string;
  project: string;
  projectId: string;
};

const exampleSql = `CREATE TABLE public.example_tasks (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title text NOT NULL,
    description text,
    is_complete boolean NOT NULL DEFAULT false,
    created_at timestamptz NOT NULL DEFAULT now()
);`;

export function TableEditor({ organization, project, projectId }: TableEditorProps) {
  const [tables, setTables] = useState<TableDefinition[]>([]);
  const [selected, setSelected] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const dashboardHref = `/dashboard?projectId=${encodeURIComponent(projectId)}`;
  const editorParams = new URLSearchParams({ projectId });
  const sqlEditorHref = `/sql-editor?${editorParams.toString()}`;
  const filteredTables = useMemo(
    () => tables.filter((table) => table.name.toLowerCase().includes(search.toLowerCase())),
    [search, tables],
  );
  const selectedTable = tables.find((table) => table.name === selected);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/tables?projectId=${encodeURIComponent(projectId)}`)
      .then(async (response) => {
        const result = await response.json() as { tables?: TableDefinition[]; error?: string };
        if (!response.ok) throw new Error(result.error || "Could not load tables.");
        return result.tables ?? [];
      })
      .then((nextTables) => {
        if (cancelled) return;
        setTables(nextTables);
        setSelected((current) => nextTables.some((table) => table.name === current) ? current : nextTables[0]?.name ?? "");
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setTables([]);
        setSelected("");
        setLoadError(error instanceof Error ? error.message : "Could not load tables.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [refreshKey, projectId]);

  async function copySql() {
    try {
      await navigator.clipboard.writeText(exampleSql);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  }

  return (
    <main className="flex min-h-screen flex-col overflow-hidden bg-background text-text lg:h-screen">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-surface px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link href={dashboardHref} aria-label="Back to dashboard" className="hidden rounded-md sm:inline-flex"><Logo /></Link>
          <Link href={dashboardHref} className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-semibold text-text hover:bg-surface-raised"><ArrowLeft aria-hidden="true" className="size-4 text-muted" /> Table Editor</Link>
          <span className="hidden h-5 w-px bg-border sm:block" />
          <span className="hidden min-w-0 items-center gap-2 text-xs text-muted sm:flex"><span className="max-w-32 truncate">{organization}</span><span>/</span><span className="max-w-40 truncate text-text">{project}</span></span>
        </div>
        <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${loading ? "border-border bg-surface-raised text-muted" : loadError ? "border-amber-500/20 bg-amber-500/10 text-amber-800" : "border-emerald-500/20 bg-emerald-500/10 text-emerald-800"}`}>
          {loading ? "Loading" : loadError ? "Not connected" : "Connected"}
        </span>
      </header>

      <div className="grid min-h-0 flex-1 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="flex max-h-[42vh] min-h-0 flex-col border-b border-border bg-surface lg:max-h-none lg:border-r lg:border-b-0">
          <div className="border-b border-border p-4">
            <div className="flex h-10 items-center justify-between rounded-xl border border-border bg-background px-3 text-sm">
              <span className="text-muted">schema <span className="ml-1 font-medium text-text">public</span></span>
              <Database aria-hidden="true" className="size-4 text-muted" />
            </div>
            <Link href={sqlEditorHref} className="mt-2 flex h-10 w-full items-center gap-2 rounded-xl border border-border px-3 text-sm font-medium text-muted transition hover:bg-surface-raised hover:text-text"><Plus aria-hidden="true" className="size-4" /> New table</Link>
            {tables.length ? (
              <label className="mt-4 flex h-10 items-center gap-2 rounded-xl border border-border bg-background px-3 text-muted focus-within:border-accent-end">
                <Search aria-hidden="true" className="size-4 shrink-0" />
                <input aria-label="Search tables" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tables..." className="min-w-0 flex-1 bg-transparent text-sm text-text outline-none placeholder:text-muted" />
                {search ? <button type="button" aria-label="Clear search" onClick={() => setSearch("")}><X aria-hidden="true" className="size-3.5" /></button> : null}
              </label>
            ) : null}
          </div>

          <div className="flex-1 overflow-y-auto p-2">
            <div className="flex items-center justify-between px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Tables <span>{loading ? "…" : tables.length}</span></div>
            {loading ? <p className="flex items-center gap-2 px-3 py-5 text-xs text-muted"><LoaderCircle aria-hidden="true" className="size-3.5 animate-spin" /> Loading tables</p> : null}
            {!loading && filteredTables.map((table) => (
              <button key={table.name} type="button" onClick={() => setSelected(table.name)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${selected === table.name ? "bg-accent-start/15 text-text" : "text-muted hover:bg-surface-raised hover:text-text"}`}>
                <Table2 aria-hidden="true" className={`size-4 shrink-0 ${selected === table.name ? "text-accent-end" : "text-muted"}`} />
                <span className="min-w-0 flex-1 truncate">{table.name}</span>
                <span className="text-[10px] text-muted">{table.columns.length}</span>
              </button>
            ))}
            {!loading && !loadError && tables.length === 0 ? <p className="px-3 py-5 text-xs leading-5 text-muted">No tables yet.</p> : null}
            {!loading && loadError ? <p className="px-3 py-5 text-xs leading-5 text-amber-800">Database unavailable.</p> : null}
            {!loading && tables.length > 0 && filteredTables.length === 0 ? <p className="px-3 py-5 text-xs text-muted">No matches.</p> : null}
          </div>

          <div className="border-t border-border p-3">
            <Link href={dashboardHref} className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-muted hover:bg-surface-raised hover:text-text"><ArrowLeft aria-hidden="true" className="size-3.5" /> Dashboard</Link>
          </div>
        </aside>

        <section className="flex min-h-[58vh] min-w-0 flex-col lg:min-h-0">
          <div className="flex h-12 shrink-0 items-center justify-between border-b border-border bg-surface/60 px-4 sm:px-6">
            <div className="flex h-full items-center gap-2 border-r border-border bg-background/70 px-3 text-sm italic text-text"><Table2 aria-hidden="true" className="size-4 text-accent-end" />{selectedTable?.name ?? "public"}</div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => { setLoadError(""); setLoading(true); setRefreshKey((current) => current + 1); }} aria-label="Refresh tables" className="inline-flex size-8 items-center justify-center rounded-lg text-muted hover:bg-surface-raised hover:text-text"><RefreshCw aria-hidden="true" className="size-4" /></button>
              <Link href={sqlEditorHref} aria-label="Open SQL Editor" className="inline-flex size-8 items-center justify-center rounded-lg text-muted hover:bg-surface-raised hover:text-text"><Code2 aria-hidden="true" className="size-4" /></Link>
            </div>
          </div>

          {selectedTable ? (
            <div className="flex-1 overflow-auto bg-background">
              <table className="w-full min-w-max border-collapse text-left text-sm">
                <thead className="sticky top-0 z-10 bg-surface">
                  <tr>
                    <th scope="col" className="sticky left-0 z-20 w-12 border-b border-r border-border bg-surface px-3 py-3">#</th>
                    {selectedTable.columns.map((column) => (
                      <th key={column.name} scope="col" className="min-w-48 border-b border-r border-border px-3 py-3 last:border-r-0">
                        <span className="flex items-center gap-2">
                          {column.key === "primary" ? <KeyRound aria-label="Primary key" className="size-3.5 shrink-0 text-emerald-700" /> : null}
                          {column.key === "foreign" ? <Link2 aria-label="Foreign key" className="size-3.5 shrink-0 text-emerald-700" /> : null}
                          <span className="font-medium text-text">{column.name}</span>
                          <span className="text-xs font-normal text-muted">{column.type}</span>
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody><tr><td colSpan={selectedTable.columns.length + 1} className="px-6 py-14 text-center text-xs text-muted">No rows in this table yet.</td></tr></tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-1 items-center justify-center overflow-auto p-5 sm:p-8">
              <section aria-labelledby="empty-tables-heading" className="w-full max-w-2xl rounded-2xl border border-border bg-surface p-5 shadow-xl shadow-black/10 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-start/15 text-accent-end"><Table2 aria-hidden="true" className="size-5" /></span>
                  <div>
                    <h1 id="empty-tables-heading" className="text-lg font-semibold text-text">{loadError ? "Could not load tables" : "No tables to display"}</h1>
                    <p className="mt-1 text-sm leading-6 text-muted">Create a table and its columns with this SQL.</p>
                  </div>
                </div>

                <div className="mt-6 overflow-hidden rounded-xl border border-border bg-[#F7F8F6]">
                  <div className="flex items-center justify-between border-b border-border/70 px-4 py-2.5">
                    <span className="text-xs font-medium text-muted">Create table</span>
                    <button type="button" onClick={copySql} className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-xs text-muted transition hover:bg-surface-raised hover:text-text">
                      {copied ? <Check aria-hidden="true" className="size-3.5 text-emerald-700" /> : <Copy aria-hidden="true" className="size-3.5" />}
                      {copied ? "Copied" : "Copy SQL"}
                    </button>
                  </div>
                  <div className="overflow-x-auto p-4 font-mono text-xs leading-6 sm:text-[13px]">
                    <pre className="min-w-max text-[#26312D]"><code><span className="text-[#3468B2]">CREATE TABLE</span> <span className="text-[#168078]">public.example_tasks</span> ({"\n"}{"    "}<span className="text-[#26312D]">id</span> <span className="text-[#168078]">bigint</span> <span className="text-[#3468B2]">GENERATED ALWAYS AS IDENTITY PRIMARY KEY</span>,{"\n"}{"    "}<span className="text-[#26312D]">title</span> <span className="text-[#168078]">text</span> <span className="text-[#3468B2]">NOT NULL</span>,{"\n"}{"    "}<span className="text-[#26312D]">description</span> <span className="text-[#168078]">text</span>,{"\n"}{"    "}<span className="text-[#26312D]">is_complete</span> <span className="text-[#168078]">boolean</span> <span className="text-[#3468B2]">NOT NULL DEFAULT</span> <span className="text-[#A66A13]">false</span>,{"\n"}{"    "}<span className="text-[#26312D]">created_at</span> <span className="text-[#168078]">timestamptz</span> <span className="text-[#3468B2]">NOT NULL DEFAULT</span> <span className="text-[#7651A8]">now</span>(){"\n"});</code></pre>
                  </div>
                </div>

                {copyError ? <p role="status" className="mt-3 text-xs text-amber-800">Copy failed. Select the SQL and copy it.</p> : null}
                {loadError ? <p role="status" className="mt-3 text-xs text-amber-800">{loadError}</p> : null}
                <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-5 text-muted">Paste it in SQL Editor, run it, then refresh this page.</p>
                  <Link href={sqlEditorHref} className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-start to-accent-end px-4 text-sm font-semibold text-white transition hover:brightness-110"><Code2 aria-hidden="true" className="size-4" /> Open SQL Editor</Link>
                </div>
              </section>
            </div>
          )}

          <footer className="flex h-9 shrink-0 items-center justify-between border-t border-border bg-surface px-4 text-[10px] text-muted sm:px-5"><span>public · {selectedTable?.name ?? "No table selected"}</span><span>{selectedTable ? `${selectedTable.columns.length} columns` : loading ? "Loading" : `${tables.length} tables`} <span className="mx-1.5">·</span> PostgreSQL</span></footer>
        </section>
      </div>
    </main>
  );
}
