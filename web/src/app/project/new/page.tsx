import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { ProjectForm } from "@/components/project-form";
import { site } from "@/config/site";
import { Suspense } from "react";
import { requirePageOrganizationAccess } from "@/lib/auth-pages";
import { notFound, redirect } from "next/navigation";

export const metadata: Metadata = {
  title: `New project · ${site.name}`,
  description: "Create a project inside your organization.",
};

export default function NewProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ organizationId?: string; plan?: string }>;
}) {
  return <Suspense fallback={<main className="min-h-screen bg-background" />}><NewProjectContent searchParams={searchParams} /></Suspense>;
}

async function NewProjectContent({ searchParams }: {
  searchParams: Promise<{ organizationId?: string; plan?: string }>;
}) {
  const params = await searchParams;
  if (!params.organizationId) redirect("/organization/new");
  const { organization, role } = await requirePageOrganizationAccess(params.organizationId);
  if (role !== "owner" && role !== "admin") notFound();
  const plan = params.plan === "pro" ? "Pro" : "Free";

  return (
    <main id="main" className="min-h-screen bg-background text-text">
      <header className="flex min-h-16 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur sm:gap-4 sm:px-8">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0 rounded-md">
          <Logo />
        </Link>
        <span className="hidden h-6 w-px bg-border sm:block" aria-hidden="true" />
        <div className="flex min-w-0 items-center gap-2 text-sm">
          <span className="max-w-36 truncate font-medium text-text sm:max-w-56">{organization.name}</span>
          <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
            {plan}
          </span>
          <span className="text-muted" aria-hidden="true">/</span>
          <h1 className="shrink-0 font-medium text-text">New project</h1>
        </div>
      </header>

      <div className="relative mx-auto flex w-full max-w-5xl justify-center overflow-hidden px-4 py-10 sm:px-8 sm:py-14">
        <div className="hero-glow" aria-hidden="true" />
        <section
          aria-labelledby="project-heading"
          className="relative w-full max-w-[810px] overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-black/20"
        >
          <div className="border-b border-border px-5 py-5 sm:px-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent-end">Project setup</p>
            <h2 id="project-heading" className="text-lg font-semibold text-text">
              Create a new project
            </h2>
            <p className="mt-1 max-w-xl text-sm leading-5 text-muted">
              Create a project record in your organization. Dedicated database provisioning will follow in a later step.
            </p>
          </div>
          <ProjectForm organization={organization.name} organizationId={organization.id} plan={plan} />
        </section>
      </div>
    </main>
  );
}
