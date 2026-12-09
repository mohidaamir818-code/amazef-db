import type { Metadata } from "next";
import Link from "next/link";
import { LockKeyhole, ShieldCheck } from "lucide-react";
import { SignInForm } from "@/components/sign-in-form";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `Sign in · ${site.name}`,
  description: `Sign in to your ${site.name} console account.`,
};

export default function SignInPage() {
  return (
    <div>
      <SiteHeader />
      <main id="main" className="relative overflow-hidden">
        <div className="hero-glow" aria-hidden="true" />
        <div className="relative mx-auto grid w-full min-w-0 max-w-6xl grid-cols-1 items-center gap-12 px-4 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_28rem] lg:py-20">
          <div className="min-w-0 max-w-xl">
            <p className="text-sm font-medium text-muted">Welcome back</p>
            <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-text sm:text-5xl">Sign in to your console</h1>
            <p className="mt-4 text-base leading-7 text-muted sm:text-lg">Use the email and password connected to your account.</p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3 text-sm text-muted"><span className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface text-text"><LockKeyhole aria-hidden="true" className="size-4" /></span><span className="pt-2">Your session is stored in a secure, HTTP-only cookie.</span></li>
              <li className="flex items-start gap-3 text-sm text-muted"><span className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface text-text"><ShieldCheck aria-hidden="true" className="size-4" /></span><span className="pt-2">Project access is checked on the server.</span></li>
            </ul>
          </div>
          <section aria-labelledby="sign-in-heading" className="min-w-0 rounded-3xl border border-border bg-surface p-6 sm:p-8">
            <h2 id="sign-in-heading" className="text-2xl font-semibold text-text">Sign in</h2>
            <p className="mt-2 text-sm leading-6 text-muted">Enter your account details to continue.</p>
            <div className="mt-6"><SignInForm /></div>
            <p className="mt-4 text-sm text-muted"><Link href="/" className="text-text underline decoration-border underline-offset-4">Back to the homepage</Link></p>
          </section>
        </div>
      </main>
    </div>
  );
}
