import type { Metadata } from "next";
import Link from "next/link";
import { LockKeyhole, Mail, UserRound } from "lucide-react";
import { SignUpForm } from "@/components/sign-up-form";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/config/site";
import { connection } from "next/server";
import { isEnabled } from "@/lib/console-database";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: `Sign up · ${site.name}`,
  description: `Create a ${site.name} project login with your name, email, and password.`,
};

const notes = [
  { icon: UserRound, text: "Your name is how the workspace greets you." },
  { icon: Mail, text: "The email is the address you will sign in with." },
  { icon: LockKeyhole, text: "The password is typed twice so a typo is caught." },
];

export default function SignUpPage() {
  return <Suspense fallback={<main className="min-h-screen bg-background" />}><SignUpContent /></Suspense>;
}

async function SignUpContent() {
  await connection();
  const signupEnabled = isEnabled("ALLOW_SIGNUP");
  return (
    <div>
      <SiteHeader />
      <main id="main" className="relative overflow-hidden">
        <div className="hero-glow" aria-hidden="true" />
        <div className="relative mx-auto grid w-full min-w-0 max-w-6xl grid-cols-1 items-center gap-12 px-4 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_28rem] lg:py-20">
          <div className="min-w-0 max-w-xl">
            <p className="text-sm font-medium text-muted">New project</p>
            <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-text sm:text-5xl">
              Start a project with your own login
            </h1>
            <p className="mt-4 text-base leading-7 text-muted sm:text-lg">
              Add your name, email, and a password to create your console account.
            </p>
            <ul className="mt-8 space-y-4">
              {notes.map((note) => {
                const Icon = note.icon;
                return (
                  <li key={note.text} className="flex items-start gap-3 text-sm text-muted">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="pt-2">{note.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <section
            aria-labelledby="sign-up-heading"
            className="min-w-0 rounded-3xl border border-border bg-surface p-6 sm:p-8"
          >
            <h2 id="sign-up-heading" className="text-2xl font-semibold text-text">
              Create your login
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              {signupEnabled ? "Choose a password with at least 12 characters." : "Public account creation is disabled. Use an administrator-provisioned account to sign in."}
            </p>
            <div className="mt-6">
              {signupEnabled ? <SignUpForm /> : <Link href="/sign-in" className="inline-flex h-11 w-full items-center justify-center rounded-full border border-border text-sm font-medium text-text hover:bg-surface-raised">Go to sign in</Link>}
            </div>
            <p className="mt-2 text-sm text-muted">
              <Link href="/" className="text-text underline decoration-border underline-offset-4">
                Back to the homepage
              </Link>
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
