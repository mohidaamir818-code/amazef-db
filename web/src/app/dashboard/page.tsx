import type { Metadata } from "next";
import {
  Activity,
  ArrowUpRight,
  Bell,
  Box,
  ChevronDown,
  CircleHelp,
  Clock3,
  Code2,
  Database,
  ExternalLink,
  HardDrive,
  Layers3,
  LayoutDashboard,
  LifeBuoy,
  LockKeyhole,
  MoreHorizontal,
  Plus,
  Search,
  Server,
  Settings2,
  ShieldCheck,
  Table2,
  TerminalSquare,
  UsersRound,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { requirePageProjectAccess, requirePageUser } from "@/lib/auth-pages";
import { getConsolePool } from "@/lib/console-database";
import { SignOutButton } from "@/components/sign-out-button";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `Dashboard · ${site.name}`,
  description: "Overview of your DataBaseX project.",
};

type SearchParams = Promise<{ projectId?: string }>;

const navigation = [
  { href: "#overview", label: "Overview", icon: LayoutDashboard },
  { href: "#database", label: "Database", icon: Database },
  { href: "/table-editor", label: "Tables", icon: Table2 },
  { href: "/sql-editor", label: "SQL Editor", icon: TerminalSquare },
  { href: "#api", label: "API", icon: Code2 },
  { href: "#auth", label: "Authentication", icon: UsersRound },
  { href: "#storage", label: "Storage", icon: HardDrive },
];

const activityRows = [
  { title: "Project workspace created", detail: "Setup preview", time: "Just now", icon: Zap },
  { title: "Data API enabled", detail: "Default project setting", time: "Just now", icon: Code2 },
  { title: "PostgreSQL 16 selected", detail: "Database configuration", time: "Just now", icon: Database },
];

export default function DashboardPage({ searchParams }: { searchParams: SearchParams }) {
  return <Suspense fallback={<main className="min-h-screen bg-background" />}><DashboardContent searchParams={searchParams} /></Suspense>;
}

async function DashboardContent({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const projectId = params.projectId;
  if (!projectId) {
    const user = await requirePageUser();
    const { rows } = await getConsolePool().query<{ id: string }>(`
      SELECT p.id FROM public.projects p
      JOIN public.memberships m ON m.organization_id = p.organization_id
      WHERE m.user_id = $1 AND p.status = 'active'
      ORDER BY p.created_at ASC LIMIT 1
    `, [user.id]);
    if (!rows[0]) redirect("/organization/new");
    redirect(`/dashboard?projectId=${encodeURIComponent(rows[0].id)}`);
  }
  const { project: currentProject, organization: currentOrganization, user } = await requirePageProjectAccess(projectId);
  const organization = currentOrganization.name;
  const project = currentProject.name;
  const plan = currentProject.plan === "pro" ? "Pro" : "Free";
  const regions: Record<string, string> = {
    "us-east": "Americas · US East",
    "us-west": "Americas · US West",
    "eu-west": "Europe · West",
    "ap-southeast": "Asia Pacific · Southeast",
  };
  const region = regions[currentProject.region] ?? "Americas · US East";
  const editorParams = new URLSearchParams({ organization, project, projectId: currentProject.id, region: currentProject.region, plan });
  const workspaceNavigation = navigation.map((item) =>
    item.href === "/sql-editor" || item.href === "/table-editor"
      ? { ...item, href: `${item.href}?${editorParams.toString()}` }
      : item,
  );

  return (
    <div className="min-h-screen bg-background text-text">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-surface lg:flex">
        <div className="border-b border-border px-5 py-5">
          <Link href="/" aria-label={`${site.name} home`} className="inline-flex rounded-md">
            <Logo />
          </Link>
        </div>
        <div className="px-3 pt-5">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-3 py-3">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent-start to-accent-end text-sm font-semibold text-white">
              {organization.slice(0, 1).toUpperCase()}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-text">{organization}</span>
              <span className="mt-0.5 block text-xs text-muted">{plan} plan</span>
            </span>
            <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted" />
          </div>
        </div>

        <nav aria-label="Project navigation" className="flex-1 space-y-1 px-3 py-6">
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Workspace</p>
          {workspaceNavigation.map((item, index) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                  index === 0
                    ? "bg-surface-raised font-medium text-text shadow-sm"
                    : "text-muted hover:bg-surface-raised hover:text-text"
                }`}
              >
                <Icon aria-hidden="true" className={`size-4 ${index === 0 ? "text-accent-end" : "text-muted group-hover:text-text"}`} />
                {item.label}
              </a>
            );
          })}
          <div className="my-5 border-t border-border" />
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Manage</p>
          <a href="#settings" className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted transition hover:bg-surface-raised hover:text-text">
            <Settings2 aria-hidden="true" className="size-4" /> Project settings
          </a>
          <a href="#plan" className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted transition hover:bg-surface-raised hover:text-text">
            <Layers3 aria-hidden="true" className="size-4" /> Usage & plan
          </a>
        </nav>

        <div className="border-t border-border p-4">
          <a href="#help" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted hover:bg-surface-raised hover:text-text">
            <LifeBuoy aria-hidden="true" className="size-4" /> Help center
          </a>
          <div className="mt-3 flex items-center gap-3 rounded-xl bg-background p-3">
            <span className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface-raised text-xs font-semibold text-text">DB</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-text">{user.fullName}</span>
              <span className="block truncate text-xs text-muted">{user.email}</span>
            </span>
            <MoreHorizontal aria-hidden="true" className="size-4 text-muted" />
          </div>
          <SignOutButton />
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-7">
            <div className="flex min-w-0 items-center gap-3 lg:gap-4">
              <Link href="/" aria-label={`${site.name} home`} className="lg:hidden">
                <Logo />
              </Link>
              <span className="hidden items-center gap-2 text-sm text-muted sm:flex">
                <span className="max-w-40 truncate">{organization}</span>
                <span aria-hidden="true">/</span>
                <span className="max-w-48 truncate font-medium text-text">{project}</span>
              </span>
              <span className="truncate text-sm font-medium text-text sm:hidden">{project}</span>
            </div>
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <div className="hidden h-9 w-56 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-sm text-muted md:flex">
                <Search aria-hidden="true" className="size-4" />
                <span>Search anything...</span>
                <kbd className="ml-auto rounded border border-border px-1.5 py-0.5 text-[10px]">⌘ K</kbd>
              </div>
              <a href="#help" aria-label="Help" className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted transition hover:bg-surface hover:text-text">
                <CircleHelp aria-hidden="true" className="size-4" />
              </a>
              <a href="#activity" aria-label="Recent activity" className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted transition hover:bg-surface hover:text-text">
                <Bell aria-hidden="true" className="size-4" />
              </a>
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-accent-start to-accent-end text-xs font-bold text-white">DB</span>
            </div>
          </div>
          <nav aria-label="Mobile project navigation" className="flex gap-1 overflow-x-auto border-t border-border px-3 py-2 lg:hidden">
            {workspaceNavigation.map((item, index) => {
              const Icon = item.icon;
              return (
                <a key={item.href} href={item.href} className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs ${index === 0 ? "bg-surface-raised text-text" : "text-muted hover:bg-surface-raised hover:text-text"}`}>
                  <Icon aria-hidden="true" className="size-3.5" /> {item.label}
                </a>
              );
            })}
          </nav>
        </header>

        <main id="main" className="mx-auto max-w-[1440px] px-4 py-8 sm:px-7 lg:px-10">
          <section id="overview" className="scroll-mt-24">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-accent-end/25 bg-accent-end/10 px-2.5 py-1 text-xs font-medium text-accent-end">
                  <span className="size-1.5 rounded-full bg-accent-end" /> Preview workspace
                </div>
                <h1 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">Your project overview</h1>
                <p className="mt-2 text-sm text-muted">Welcome to <span className="font-medium text-text">{project}</span>. Your workspace, at a glance.</p>
              </div>
              <div className="flex gap-2">
                <a href="#connect" className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-medium text-text transition hover:bg-surface-raised">
                  <Code2 aria-hidden="true" className="size-4" /> Connect
                </a>
                <a href="#tables" className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-accent-start to-accent-end px-4 text-sm font-semibold text-white shadow-lg shadow-accent-start/20 transition hover:brightness-110">
                  <Plus aria-hidden="true" className="size-4" /> New table
                </a>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-accent-start/25 bg-gradient-to-r from-accent-start/10 via-surface to-accent-end/10 p-4 sm:items-center">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-start/15 text-accent-end"><SparkleIcon /></span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-text">Your dashboard preview is ready</p>
                <p className="mt-1 text-sm leading-5 text-muted">This workspace currently shows sample data. Live metrics and project actions will be available when database provisioning is connected.</p>
              </div>
              <a href="#connect" className="hidden shrink-0 items-center gap-1 text-sm font-medium text-accent-end hover:text-text sm:inline-flex">Explore setup <ArrowUpRight aria-hidden="true" className="size-4" /></a>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <MetricCard icon={Table2} label="Tables" value="—" detail="No live connection" trend="Not available" tone="violet" />
              <MetricCard icon={Activity} label="API requests" value="2.4k" detail="Example activity" trend="+18.6%" tone="fuchsia" />
              <MetricCard icon={HardDrive} label="Database storage" value="128 MB" detail="Example usage" trend="of 500 MB" tone="cyan" />
              <MetricCard icon={Zap} label="Project status" value="Preview" detail="Awaiting provisioning" trend="Setup incomplete" tone="amber" />
            </div>
          </section>

          <div className="mt-8 grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.9fr)]">
            <section id="database" className="scroll-mt-24 rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-800"><Database aria-hidden="true" className="size-5" /></span>
                  <div>
                    <h2 className="font-semibold text-text">Database overview</h2>
                    <p className="mt-1 text-xs text-muted">Your project configuration</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-800">
                  <Clock3 aria-hidden="true" className="size-3.5" /> Not provisioned
                </span>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <InfoTile label="Engine" value="PostgreSQL 16" icon={Server} />
                <InfoTile label="Region" value={region} icon={Layers3} />
                <InfoTile label="Organization" value={organization} icon={Box} />
              </div>
              <div className="mt-5 rounded-xl border border-border bg-background/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-text">Connection details</p>
                    <p className="mt-1 text-xs text-muted">Available after your database is provisioned.</p>
                  </div>
                  <a href="#connect" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-end hover:text-text">View setup <ArrowUpRight aria-hidden="true" className="size-4" /></a>
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2.5 font-mono text-xs text-muted">
                  <LockKeyhole aria-hidden="true" className="size-3.5 shrink-0 text-accent-end" />
                  <span className="truncate">DATABASE_URL=••••••••••••••••••••</span>
                  <span className="ml-auto rounded bg-surface-raised px-1.5 py-1 font-sans text-[10px]">Hidden</span>
                </div>
              </div>
            </section>

            <section id="activity" className="scroll-mt-24 rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-text">Recent activity</h2>
                  <p className="mt-1 text-xs text-muted">A quick look at this project</p>
                </div>
                <button type="button" aria-label="More activity options" className="inline-flex size-8 items-center justify-center rounded-lg text-muted hover:bg-surface-raised hover:text-text"><MoreHorizontal aria-hidden="true" className="size-4" /></button>
              </div>
              <div className="mt-5 space-y-1">
                {activityRows.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex gap-3 rounded-xl px-2 py-3">
                      <span className={`relative inline-flex size-9 shrink-0 items-center justify-center rounded-full ${index === 0 ? "bg-accent-start/15 text-accent-end" : "bg-surface-raised text-muted"}`}>
                        <Icon aria-hidden="true" className="size-4" />
                        {index < activityRows.length - 1 ? <span className="absolute left-1/2 top-9 h-5 w-px -translate-x-1/2 bg-border" /> : null}
                      </span>
                      <span className="min-w-0 flex-1 pt-0.5">
                        <span className="block text-sm font-medium text-text">{item.title}</span>
                        <span className="mt-1 block text-xs text-muted">{item.detail}</span>
                      </span>
                      <span className="shrink-0 pt-1 text-[11px] text-muted">{item.time}</span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-2 border-t border-border pt-4 text-xs text-muted">Example activity for your dashboard preview.</p>
            </section>
          </div>

          <section id="tables" className="scroll-mt-24 mt-5 overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="flex flex-col justify-between gap-3 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:px-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-800"><Table2 aria-hidden="true" className="size-5" /></span>
                <div><h2 className="font-semibold text-text">Tables</h2><p className="mt-1 text-xs text-muted">Connect your database to see its tables</p></div>
              </div>
              <Link href={`/table-editor?${editorParams.toString()}`} className="inline-flex h-9 items-center justify-center gap-2 self-start rounded-full border border-border px-3 text-sm font-medium text-text transition hover:bg-surface-raised sm:self-auto"><Table2 aria-hidden="true" className="size-4" /> Table editor</Link>
            </div>
            <div className="flex min-h-36 flex-col items-center justify-center px-5 py-8 text-center">
              <span className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-background text-muted"><Table2 aria-hidden="true" className="size-4" /></span>
              <p className="mt-3 text-sm font-medium text-text">No tables to show</p>
              <p className="mt-1 text-xs text-muted">Tables will appear here after a database is connected.</p>
            </div>
          </section>

          <section className="mt-5 grid gap-5 xl:grid-cols-2">
            <div id="api" className="scroll-mt-24 rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3"><span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent-start/10 text-accent-end"><Code2 aria-hidden="true" className="size-5" /></span><div><h2 className="font-semibold text-text">Data API</h2><p className="mt-1 text-xs text-muted">A REST API for your database</p></div></div>
                <span className="rounded-full border border-accent-end/25 bg-accent-end/10 px-2.5 py-1 text-xs font-medium text-accent-end">Enabled in preview</span>
              </div>
              <p className="mt-5 text-sm leading-6 text-muted">Start building with a generated API as soon as project provisioning is available.</p>
              <div className="mt-4 rounded-xl border border-border bg-background p-3 font-mono text-xs text-muted"><span className="text-accent-end">GET</span> /rest/v1/your_table</div>
              <a href="#connect" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-end hover:text-text">API documentation <ExternalLink aria-hidden="true" className="size-3.5" /></a>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FeatureCard id="auth" icon={ShieldCheck} title="Authentication" subtitle="Manage users and access" status="Ready to configure" tone="emerald" />
              <FeatureCard id="storage" icon={HardDrive} title="Storage" subtitle="Store and serve files" status="Ready to configure" tone="cyan" />
            </div>
          </section>

          <section id="connect" className="scroll-mt-24 mt-5 rounded-2xl border border-accent-start/25 bg-gradient-to-br from-surface via-surface to-accent-start/10 p-5 sm:p-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-start/15 text-accent-end"><Code2 aria-hidden="true" className="size-5" /></span>
                <div><h2 className="font-semibold text-text">Connect your application</h2><p className="mt-1 max-w-xl text-sm leading-5 text-muted">Use your project credentials in your app once a live database has been provisioned. Keep secrets on the server and out of public code.</p></div>
              </div>
              <a href="#settings" className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-start to-accent-end px-4 text-sm font-semibold text-white transition hover:brightness-110">View connection guide <ArrowUpRight aria-hidden="true" className="size-4" /></a>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <QuickStep number="01" title="Provision database" detail="Create your dedicated Postgres instance." />
              <QuickStep number="02" title="Add your schema" detail="Create tables or apply migrations." />
              <QuickStep number="03" title="Connect securely" detail="Use server-side credentials in your app." />
            </div>
          </section>

          <section id="settings" className="scroll-mt-24 mt-5 grid gap-5 pb-8 xl:grid-cols-[1.3fr_0.7fr]">
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-center gap-3"><span className="inline-flex size-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-800"><Settings2 aria-hidden="true" className="size-5" /></span><div><h2 className="font-semibold text-text">Project settings</h2><p className="mt-1 text-xs text-muted">Your current configuration</p></div></div>
              <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                <SettingItem label="Project" value={project} />
                <SettingItem label="Organization" value={organization} />
                <SettingItem label="Plan" value={`${plan} · ${plan === "Free" ? "$0" : "$19"}/month example`} />
              </dl>
            </div>
            <div id="plan" className="scroll-mt-24 rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Current plan</p>
              <div className="mt-3 flex items-end justify-between gap-3"><div><p className="text-2xl font-semibold text-text">{plan}</p><p className="mt-1 text-sm text-muted">Example plan selection</p></div><Layers3 aria-hidden="true" className="size-7 text-accent-end" /></div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-background"><div className="h-full w-[26%] rounded-full bg-gradient-to-r from-accent-start to-accent-end" /></div>
              <p className="mt-2 flex items-center justify-between text-xs text-muted"><span>Example usage</span><span>26%</span></p>
            </div>
          </section>

          <footer id="help" className="flex flex-col gap-2 border-t border-border py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {site.name} · Project dashboard preview</p>
            <div className="flex gap-4"><a href="#overview" className="hover:text-text">Back to top</a><Link href="/" className="hover:text-text">Website</Link></div>
          </footer>
        </main>
      </div>
    </div>
  );
}

function SparkleIcon() {
  return <Zap aria-hidden="true" className="size-4" />;
}

function MetricCard({
  icon: Icon,
  label,
  value,
  detail,
  trend,
  tone,
}: {
  icon: typeof Database;
  label: string;
  value: string;
  detail: string;
  trend: string;
  tone: "violet" | "fuchsia" | "cyan" | "amber";
}) {
  const styles = {
    violet: "bg-violet-500/10 text-violet-800",
    fuchsia: "bg-accent-start/10 text-accent-end",
    cyan: "bg-cyan-500/10 text-cyan-800",
    amber: "bg-amber-500/10 text-amber-800",
  };
  return (
    <article className="rounded-2xl border border-border bg-surface p-5 transition hover:border-accent-start/40 hover:bg-surface-raised/50">
      <div className="flex items-center justify-between gap-3"><span className="text-sm font-medium text-muted">{label}</span><span className={`inline-flex size-9 items-center justify-center rounded-xl ${styles[tone]}`}><Icon aria-hidden="true" className="size-4" /></span></div>
      <p className="mt-5 text-2xl font-semibold tracking-tight text-text">{value}</p>
      <div className="mt-2 flex items-center justify-between gap-2 text-xs"><span className="text-muted">{detail}</span><span className="inline-flex items-center gap-1 text-muted"><ArrowUpRight aria-hidden="true" className="size-3" />{trend}</span></div>
    </article>
  );
}

function InfoTile({ label, value, icon: Icon }: { label: string; value: string; icon: typeof Database }) {
  return (
    <div className="rounded-xl border border-border bg-background/60 p-3.5">
      <div className="flex items-center gap-2 text-xs text-muted"><Icon aria-hidden="true" className="size-3.5" />{label}</div>
      <p className="mt-2 truncate text-sm font-medium text-text">{value}</p>
    </div>
  );
}

function FeatureCard({
  id,
  icon: Icon,
  title,
  subtitle,
  status,
  tone,
}: {
  id: string;
  icon: typeof Database;
  title: string;
  subtitle: string;
  status: string;
  tone: "emerald" | "cyan";
}) {
  const iconStyle = tone === "emerald" ? "bg-emerald-500/10 text-emerald-800" : "bg-cyan-500/10 text-cyan-800";
  return (
    <article id={id} className="scroll-mt-24 rounded-2xl border border-border bg-surface p-5 transition hover:border-accent-start/40">
      <span className={`inline-flex size-10 items-center justify-center rounded-xl ${iconStyle}`}><Icon aria-hidden="true" className="size-5" /></span>
      <h2 className="mt-4 font-semibold text-text">{title}</h2>
      <p className="mt-1 text-xs text-muted">{subtitle}</p>
      <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted"><span className="size-1.5 rounded-full bg-accent-end" />{status}</div>
    </article>
  );
}

function QuickStep({ number, title, detail }: { number: string; title: string; detail: string }) {
  return (
    <div className="rounded-xl border border-border bg-background/60 p-4">
      <span className="font-mono text-xs font-semibold text-accent-end">{number}</span>
      <h3 className="mt-2 text-sm font-medium text-text">{title}</h3>
      <p className="mt-1 text-xs leading-5 text-muted">{detail}</p>
    </div>
  );
}

function SettingItem({ label, value }: { label: string; value: string }) {
  return (
    <div><dt className="text-xs text-muted">{label}</dt><dd className="mt-1 truncate text-sm font-medium text-text">{value}</dd></div>
  );
}
