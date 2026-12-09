"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { csrfFetch } from "@/lib/csrf-client";

export function SignInForm() {
  const router = useRouter();
  const id = useId();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const response = await csrfFetch("/api/auth/sign-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setError(result.error ?? "Email or password is incorrect.");
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not sign in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div>
        <label htmlFor={`${id}-email`} className="text-sm font-medium text-text">Email</label>
        <input id={`${id}-email`} type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-3 text-text outline-none focus:border-accent-end" />
      </div>
      <div>
        <label htmlFor={`${id}-password`} className="text-sm font-medium text-text">Password</label>
        <input id={`${id}-password`} type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-3 text-text outline-none focus:border-accent-end" />
      </div>
      {error ? <p role="alert" className="text-sm text-red-700">{error}</p> : null}
      <button type="submit" disabled={submitting} className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-accent-start to-accent-end px-4 py-3 text-sm font-semibold text-white disabled:opacity-60">{submitting ? "Signing in…" : "Sign in"}</button>
      <p className="text-sm text-muted">Need an account? <Link href="/sign-up" className="font-medium text-accent-end underline underline-offset-4">Create one</Link></p>
    </form>
  );
}
