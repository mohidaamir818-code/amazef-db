"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { csrfFetch } from "@/lib/csrf-client";

export function OrganizationForm() {
  const router = useRouter();
  const id = useId();
  const [name, setName] = useState("");
  const [plan, setPlan] = useState("free");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName || trimmedName.length > 80) {
      setError("Enter an organization name using 1 to 80 characters.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      const response = await csrfFetch("/api/organizations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmedName, plan }),
      });
      const result = await response.json() as { organization?: { id: string }; error?: string };
      if (!response.ok || !result.organization) {
        setError(result.error ?? "Could not create this organization.");
        return;
      }
      router.push(`/project/new?organizationId=${encodeURIComponent(result.organization.id)}&plan=${encodeURIComponent(plan)}`);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not create this organization.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="grid gap-3 border-b border-border px-5 py-5 sm:grid-cols-[minmax(130px,1fr)_minmax(0,2fr)] sm:gap-6 sm:px-6">
        <label htmlFor={`${id}-name`} className="pt-2 text-sm font-medium text-text">
          Name
        </label>
        <div>
          <input
            id={`${id}-name`}
            name="organizationName"
            type="text"
            autoComplete="organization"
            placeholder="e.g. Acme Studio"
            maxLength={80}
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : `${id}-name-hint`}
            className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-text outline-none transition placeholder:text-muted focus:border-accent-end focus:ring-2 focus:ring-accent-end/20"
          />
          <p id={`${id}-name-hint`} className="mt-2 text-sm leading-5 text-muted">
            What&apos;s the name of your company or team? You can change this later.
          </p>
          {error ? (
            <p id={`${id}-error`} className="mt-2 text-sm text-red-700">
            {error}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-3 border-b border-border px-5 py-5 sm:grid-cols-[minmax(130px,1fr)_minmax(0,2fr)] sm:gap-6 sm:px-6">
        <label htmlFor={`${id}-plan`} className="pt-2 text-sm font-medium text-text">
          Plan
        </label>
        <div>
          <select
            id={`${id}-plan`}
            name="plan"
            value={plan}
            onChange={(event) => setPlan(event.target.value)}
            className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-text outline-none focus:border-accent-end focus:ring-2 focus:ring-accent-end/20"
          >
            <option value="free">Free · $0/month</option>
            <option value="pro">Pro · $19/month (example)</option>
          </select>
          <p className="mt-2 text-sm leading-5 text-muted">
            Start with Free and change your plan later. Plans shown here are examples.
          </p>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 border-b border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link
          href="/"
          className="inline-flex h-9 items-center justify-center rounded-full border border-border px-4 text-sm font-medium text-text transition hover:bg-surface-raised"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-9 items-center justify-center rounded-full bg-gradient-to-r from-accent-start to-accent-end px-4 text-sm font-semibold text-text transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-end"
        >
          {submitting ? "Creating…" : "Create organization"}
        </button>
      </div>
    </form>
  );
}
