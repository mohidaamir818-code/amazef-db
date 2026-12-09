"use client";

import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  ChevronDown,
  Database,
  FileCode2,
  History,
  ListFilter,
  PanelLeftClose,
  Play,
  Plus,
  Search,
  Save,
  TerminalSquare,
  X,
} from "lucide-react";
import { useMemo, useRef, useState, type KeyboardEvent, type ReactNode, type UIEvent } from "react";
import { Logo } from "@/components/logo";

type QueryRecord = {
  id: string;
  name: string;
  sql: string;
  status: "success" | "error";
  time: string;
};

type SqlEditorProps = {
  organization: string;
  project: string;
  projectId: string;
};

export function SqlEditor({ organization, project, projectId }: SqlEditorProps) {
  const [query, setQuery] = useState("");
  const [history, setHistory] = useState<QueryRecord[]>([]);
  const [activeId, setActiveId] = useState("new-query");
  const [search, setSearch] = useState("");
  const [outputTab, setOutputTab] = useState<"results" | "logs">("results");
  const [output, setOutput] = useState<{ kind: "error" | "success"; text: string; tableName?: string } | null>(null);
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState("");
  const [running, setRunning] = useState(false);
  const [databaseConnected, setDatabaseConnected] = useState(false);
  const highlightRef = useRef<HTMLPreElement>(null);

  const filteredHistory = useMemo(
    () => history.filter((item) => `${item.name} ${item.sql}`.toLowerCase().includes(search.toLowerCase())),
    [history, search],
  );

  function loadQuery(item: QueryRecord) {
    setActiveId(item.id);
    setQuery(item.sql);
    setSaved(false);
    setNotice("");
    setOutput(null);
  }

  async function runQuery() {
    const sql = query.trim();
    if (!sql) {
      setOutput({ kind: "error", text: "Enter SQL first." });
      setOutputTab("results");
      return;
    }

    setRunning(true);
    const id = `run-${Date.now()}`;
    try {
      const response = await fetch("/api/sql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sql, projectId }),
      });
      const result = await response.json() as { error?: string; message?: string; tableName?: string; connected?: boolean };
      if (result.connected) setDatabaseConnected(true);
      if (response.status === 503) setDatabaseConnected(false);
      const record: QueryRecord = {
        id,
        name: sql.match(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?public\.([a-z_][a-z0-9_]*)/i)?.[1] ?? "SQL query",
        sql,
        status: response.ok ? "success" : "error",
        time: "Just now",
      };
      setHistory((current) => [record, ...current]);
      setActiveId(record.id);
      setOutput({
        kind: response.ok ? "success" : "error",
        text: response.ok ? result.message ?? "Query completed." : result.error ?? "The query could not be run.",
        tableName: response.ok ? result.tableName : undefined,
      });
    } catch {
      const record: QueryRecord = {
        id,
        name: sql.match(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?public\.([a-z_][a-z0-9_]*)/i)?.[1] ?? "SQL query",
        sql,
        status: "error",
        time: "Just now",
      };
      setHistory((current) => [record, ...current]);
      setActiveId(record.id);
      setOutput({ kind: "error", text: "Could not reach the local SQL service." });
    } finally {
      setRunning(false);
    }
    setOutputTab("results");
    setNotice("");
  }

  function onEditorKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      runQuery();
    }
  }

  function syncHighlightScroll(event: UIEvent<HTMLTextAreaElement>) {
    if (highlightRef.current) {
      highlightRef.current.scrollTop = event.currentTarget.scrollTop;
      highlightRef.current.scrollLeft = event.currentTarget.scrollLeft;
    }
  }

  function newQuery() {
    setQuery("");
    setActiveId("new-query");
    setSaved(false);
    setNotice("");
    setOutput(null);
  }

  return (
    <main className="flex min-h-screen flex-col overflow-hidden bg-background text-text lg:h-screen">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-surface px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link href={`/dashboard?projectId=${encodeURIComponent(projectId)}`} aria-label="Back to project dashboard" className="hidden rounded-md sm:inline-flex">
            <Logo />
          </Link>
          <Link href={`/dashboard?projectId=${encodeURIComponent(projectId)}`} className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-semibold text-text hover:bg-surface-raised">
            <ArrowLeft aria-hidden="true" className="size-4 text-muted" /> SQL Editor
          </Link>
          <span className="hidden h-5 w-px bg-border sm:block" />
          <span className="hidden min-w-0 items-center gap-2 text-xs text-muted sm:flex">
            <span className="max-w-32 truncate">{organization}</span><span>/</span><span className="max-w-40 truncate text-text">{project}</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium sm:inline-flex ${databaseConnected ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-800" : "border-amber-500/20 bg-amber-500/10 text-amber-800"}`}>
            <span className={`size-1.5 rounded-full ${databaseConnected ? "bg-emerald-300" : "bg-amber-300"}`} /> {databaseConnected ? "Connected" : "Not connected"}
          </span>
          <Link href={`/dashboard?projectId=${encodeURIComponent(projectId)}`} className="inline-flex size-8 items-center justify-center rounded-lg text-muted hover:bg-surface-raised hover:text-text" aria-label="Collapse editor navigation">
            <PanelLeftClose aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </header>

      <div className="grid min-h-0 flex-1 lg:grid-cols-[292px_minmax(0,1fr)]">
        <aside className="flex max-h-[38vh] min-h-0 flex-col border-b border-border bg-surface lg:max-h-none lg:border-r lg:border-b-0">
          <div className="border-b border-border p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-text">History</p>
              <button type="button" onClick={newQuery} aria-label="New query" className="inline-flex size-8 items-center justify-center rounded-lg border border-border text-muted transition hover:bg-surface-raised hover:text-text"><Plus aria-hidden="true" className="size-4" /></button>
            </div>
            <label className="mt-4 flex h-9 items-center gap-2 rounded-lg border border-border bg-background px-3 text-muted focus-within:border-accent-end">
              <Search aria-hidden="true" className="size-4 shrink-0" />
              <input aria-label="Search query history" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search" className="min-w-0 flex-1 bg-transparent text-sm text-text outline-none placeholder:text-muted" />
              <ListFilter aria-hidden="true" className="size-3.5 shrink-0" />
            </label>
          </div>

          <div className="flex-1 overflow-y-auto p-3">
            <div className="mb-2 flex items-center gap-2 px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted"><History aria-hidden="true" className="size-3.5" /> Recent</div>
            <div className="space-y-1">
              {filteredHistory.length ? filteredHistory.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => loadQuery(item)}
                  className={`w-full rounded-xl border px-3 py-3 text-left transition ${activeId === item.id ? "border-accent-start/35 bg-accent-start/10" : "border-transparent hover:border-border hover:bg-background/70"}`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2 text-sm font-medium text-text"><FileCode2 aria-hidden="true" className="size-4 shrink-0 text-accent-end" /><span className="truncate">{item.name}</span></span>
                    {item.status === "success" ? <Check aria-label="Successful" className="size-3.5 shrink-0 text-emerald-700" /> : <AlertCircle aria-label="Error" className="size-3.5 shrink-0 text-red-700" />}
                  </span>
                  <span className="mt-2 block truncate pl-6 font-mono text-[10px] text-muted">{item.sql.split("\n")[0]}</span>
                </button>
              )) : <p className="px-3 py-6 text-center text-xs text-muted">{search ? "No matching queries." : "No queries yet."}</p>}
            </div>
          </div>

          <div className="border-t border-border p-3">
            <Link href={`/dashboard?projectId=${encodeURIComponent(projectId)}`} className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-muted hover:bg-surface-raised hover:text-text"><ArrowLeft aria-hidden="true" className="size-3.5" /> Dashboard</Link>
          </div>
        </aside>

        <section className="flex min-h-[62vh] min-w-0 flex-col lg:min-h-0">
          <div className="flex h-11 shrink-0 items-center justify-between border-b border-border bg-surface/70 px-3 sm:px-5">
            <div className="flex h-full min-w-0 items-center gap-2 border-r border-border bg-background/70 px-3 text-xs text-text">
              <TerminalSquare aria-hidden="true" className="size-3.5 text-accent-end" /><span className="max-w-40 truncate">{activeId === "new-query" ? "Untitled query" : history.find((item) => item.id === activeId)?.name ?? "SQL query"}</span>
              {!saved ? <span className="size-1.5 rounded-full bg-amber-300" aria-label="Unsaved edits" /> : null}
            </div>
            <button type="button" onClick={newQuery} aria-label="Add query tab" className="ml-2 inline-flex size-7 items-center justify-center rounded-md text-muted hover:bg-surface-raised hover:text-text"><Plus aria-hidden="true" className="size-4" /></button>
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden items-center gap-1.5 text-xs text-muted sm:inline-flex"><Database aria-hidden="true" className="size-3.5" /> Database <ChevronDown aria-hidden="true" className="size-3.5" /></span>
              <button type="button" onClick={() => { setSaved(true); setNotice("Query saved for this editor session only."); }} className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium text-text hover:bg-surface-raised"><Save aria-hidden="true" className="size-3.5" /><span className="hidden sm:inline">Save</span></button>
              <button type="button" onClick={runQuery} disabled={running} className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-gradient-to-r from-accent-start to-accent-end px-3 text-xs font-semibold text-white shadow-md shadow-accent-start/20 hover:brightness-110 disabled:cursor-wait disabled:opacity-60"><Play aria-hidden="true" className="size-3.5 fill-current" />{running ? "Running" : "Run"} <kbd className="ml-1 hidden rounded border border-white/25 px-1 py-0.5 text-[9px] sm:inline">Ctrl ↵</kbd></button>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col">
            <div className="relative min-h-64 flex-1 bg-[#FFFFFF] lg:min-h-0">
              <div className="absolute inset-0 overflow-auto py-4">
                <div className="flex min-h-full min-w-[640px] font-mono text-[13px] leading-6">
                  <div aria-hidden="true" className="sticky left-0 w-12 shrink-0 select-none border-r border-[#E3E9E5] bg-[#F7F8F6] pr-3 text-right text-[#89948D]">
                    {Array.from({ length: Math.max(12, query.split("\n").length) }, (_, index) => <div key={index}>{index + 1}</div>)}
                  </div>
                  <div className="relative min-h-full min-w-0 flex-1 font-mono text-[13px] leading-6">
                    <pre
                      ref={highlightRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 m-0 overflow-hidden whitespace-pre-wrap break-words bg-transparent px-4 text-[#26312D]"
                    >
                      {query ? highlightSql(query) : <span className="text-[#89948D]">-- Write SQL here</span>}
                    </pre>
                    <textarea
                      aria-label="SQL query editor"
                      spellCheck={false}
                      value={query}
                      onChange={(event) => { setQuery(event.target.value); setSaved(false); setNotice(""); }}
                      onKeyDown={onEditorKeyDown}
                      onScroll={syncHighlightScroll}
                      className="relative min-h-72 w-full resize-none whitespace-pre-wrap break-words bg-transparent px-4 text-transparent caret-accent-end selection:bg-accent-start/40 selection:text-transparent outline-none lg:min-h-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            <section aria-label="Query results" className="flex min-h-52 flex-col border-t border-border bg-surface lg:h-[36vh] lg:min-h-56">
              <div className="flex h-11 shrink-0 items-center justify-between border-b border-border px-4">
                <div className="flex h-full items-center gap-5">
                  <button type="button" onClick={() => setOutputTab("results")} className={`relative h-full text-xs font-medium ${outputTab === "results" ? "text-text after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent-end" : "text-muted hover:text-text"}`}>Results</button>
                  <button type="button" onClick={() => setOutputTab("logs")} className={`relative h-full text-xs font-medium ${outputTab === "logs" ? "text-text after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent-end" : "text-muted hover:text-text"}`}>Logs</button>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-muted"><span className="hidden sm:inline">{output ? "Last run · 0 rows" : "Ready"}</span><button type="button" aria-label="Clear output" onClick={() => setOutput(null)} className="inline-flex size-7 items-center justify-center rounded-md hover:bg-surface-raised hover:text-text"><X aria-hidden="true" className="size-3.5" /></button></div>
              </div>
              <div className="min-h-0 flex-1 overflow-auto p-4 sm:p-5">
                {outputTab === "logs" ? (
                  <div className="font-mono text-xs leading-6 text-muted"><p>Editor ready.</p><p className={databaseConnected ? "text-emerald-700" : "text-amber-800"}>{databaseConnected ? "Database connected." : "Database not connected."}</p>{output ? <p className={output.kind === "error" ? "text-red-700" : "text-emerald-700"}>{output.text}</p> : null}</div>
                ) : output ? (
                  <div className={`flex items-start gap-3 rounded-xl border p-4 ${output.kind === "error" ? "border-red-400/20 bg-red-400/5" : "border-emerald-400/20 bg-emerald-400/5"}`}>
                    {output.kind === "error" ? <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-red-700" /> : <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-emerald-700" />}
                    <div><p className={`text-sm font-medium ${output.kind === "error" ? "text-red-800" : "text-emerald-800"}`}>{output.kind === "error" ? "Query failed" : "Query complete"}</p><p className="mt-1 text-xs leading-5 text-muted">{output.text}</p>{output.tableName ? <Link href={`/table-editor?projectId=${encodeURIComponent(projectId)}`} className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-accent-end hover:text-text">View {output.tableName} in Table Editor <ArrowLeft aria-hidden="true" className="size-3.5 rotate-180" /></Link> : null}</div>
                  </div>
                ) : (
                  <div className="flex h-full min-h-28 flex-col items-center justify-center text-center">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-background text-muted"><TerminalSquare aria-hidden="true" className="size-4" /></span>
                    <p className="mt-3 text-sm font-medium text-text">Run a query to see results</p>
                    {notice ? <p role="status" className="mt-3 text-xs text-accent-end">{notice}</p> : null}
                  </div>
                )}
              </div>
              <div className="flex h-8 shrink-0 items-center justify-between border-t border-border px-4 text-[10px] text-muted"><span>PostgreSQL · {project}</span><span>{query.split("\n").length} lines <span className="mx-1.5">·</span> UTF-8 <span className="mx-1.5">·</span> SQL</span></div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}

function highlightSql(sql: string): ReactNode[] {
  const keywords = new Set([
    "SELECT", "FROM", "WHERE", "ORDER", "BY", "LIMIT", "OFFSET", "INSERT", "INTO",
    "VALUES", "UPDATE", "SET", "DELETE", "CREATE", "TABLE", "IF", "NOT", "EXISTS",
    "PRIMARY", "KEY", "REFERENCES", "ON", "DELETE", "CASCADE", "CHECK", "BETWEEN",
    "AND", "OR", "AS", "ALTER", "ADD", "DROP", "INDEX", "CONSTRAINT", "UNIQUE",
    "GENERATED", "ALWAYS", "IDENTITY", "DEFAULT", "NULL", "TRUE", "FALSE", "RETURNING",
    "JOIN", "LEFT", "RIGHT", "INNER", "OUTER", "GROUP", "HAVING", "ASC", "DESC",
  ]);
  const types = new Set([
    "BIGINT", "INT", "INTEGER", "SMALLINT", "UUID", "TEXT", "VARCHAR", "BOOLEAN",
    "TIMESTAMPTZ", "TIMESTAMP", "DATE", "JSON", "JSONB", "NUMERIC", "SERIAL",
  ]);
  const functions = new Set(["NOW", "COUNT", "LOWER", "UPPER", "COALESCE", "GEN_RANDOM_UUID"]);
  const tokenPattern = /(--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"(?:""|[^"])*"|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_$]*\b|<=|>=|<>|!=|[=<>+\-*\/]|\(|\)|\[|\]|\{|\}|,|\.|;)/g;
  const result: ReactNode[] = [];
  let cursor = 0;
  let tokenIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenPattern.exec(sql)) !== null) {
    if (match.index > cursor) {
      result.push(sql.slice(cursor, match.index));
    }

    const token = match[0];
    let className = "";
    if (token.startsWith("--") || token.startsWith("/*")) {
      className = "text-[#77827C] italic";
    } else if (token.startsWith("'") || token.startsWith('"')) {
      className = "text-[#16845B]";
    } else if (/^\d/.test(token)) {
      className = "text-[#A66A13]";
    } else if (/^[A-Za-z_]/.test(token)) {
      const upper = token.toUpperCase();
      if (keywords.has(upper)) className = "text-[#3468B2]";
      else if (types.has(upper)) className = "text-[#168078]";
      else if (functions.has(upper)) className = "text-[#7651A8]";
    } else if (/^(=|<|>|<=|>=|<>|!=|\+|-|\*|\/)$/.test(token)) {
      className = "text-[#7651A8]";
    }

    result.push(className ? <span key={tokenIndex++} className={className}>{token}</span> : token);
    cursor = match.index + token.length;
  }

  if (cursor < sql.length) {
    result.push(sql.slice(cursor));
  }
  return result;
}
