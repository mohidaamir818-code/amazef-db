import type { Metadata } from "next";
import Link from "next/link";
import { OrganizationForm } from "@/components/organization-form";
import { Logo } from "@/components/logo";
import { site } from "@/config/site";
import { Suspense } from "react";
import { requirePageUser } from "@/lib/auth-pages";

export const metadata: Metadata = {
  title: `New organization · ${site.name}`,
  description: "Name your organization and choose a plan to get started.",
};

export default function NewOrganizationPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-background" />}>
      <NewOrganizationContent />
    </Suspense>
  );
}

async function NewOrganizationContent() {
  await requirePageUser();
  return (
    <main id="main" className="min-h-screen bg-background text-text">
      <header className="flex h-16 items-center gap-4 border-b border-border bg-background/85 px-5 backdrop-blur sm:px-8">
        <Link href="/" aria-label={`${site.name} home`} className="rounded-md">
          <Logo />
        </Link>
        <span className="h-6 w-px bg-border" aria-hidden="true" />
        <h1 className="text-sm font-medium text-text">New organization</h1>
      </header>

      <div className="relative mx-auto flex w-full max-w-5xl justify-center overflow-hidden px-4 py-12 sm:px-8 sm:py-16">
        <div className="hero-glow" aria-hidden="true" />
        <section
          aria-labelledby="organization-heading"
          className="relative w-full max-w-[810px] overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-black/20"
        >
          <div className="border-b border-border px-5 py-5 sm:px-6">
            <h2 id="organization-heading" className="text-lg font-semibold text-text">
              Create a new organization
            </h2>
            <p className="mt-1 max-w-xl text-sm leading-5 text-muted">
              Organizations group your projects and can have their own team members and settings.
            </p>
          </div>
          <OrganizationForm />
        </section>
      </div>
    </main>
  );
}
