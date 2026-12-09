"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Database } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { csrfFetch } from "@/lib/csrf-client";

type ProjectFormProps = {
  organization: string;
  organizationId: string;
  plan: string;
};

export function ProjectForm({ organization, organizationId, plan }: ProjectFormProps) {
  const router = useRouter();
  const id = useId();
  const [projectName, setProjectName] = useState(`${organization}'s Project`);
  const [region, setRegion] = useState("us-east");
  const [dataApi, setDataApi] = useState(true);
  const [autoApi, setAutoApi] = useState(false);
  const [autoRls, setAutoRls] = useState(false);
  const [errors, setErrors] = useState<{ projectName?: string }>({});
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (!projectName.trim() || projectName.trim().length > 80) {
      nextErrors.projectName = "Enter a project name using 1 to 80 characters.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setNotice("");
      return;
    }

    setNotice("");
    setSubmitting(true);
    try {
      const response = await csrfFetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          organizationId,
          name: projectName.trim(),
          region,
          plan: plan.toLowerCase(),
          dataApi,
          autoApi,
          autoRls,
        }),
      });
      const result = await response.json() as { project?: { id: string }; error?: string };
      if (!response.ok || !result.project) {
        setNotice(result.error ?? "Could not create this project.");
        return;
      }
      router.push(`/dashboard?projectId=${encodeURIComponent(result.project.id)}`);
    } catch (requestError) {
      setNotice(requestError instanceof Error ? requestError.message : "Could not create this project.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <FormRow label="Organization">
        <div
          id={`${id}-organization`}
          aria-label="Organization"
          className="flex h-11 items-center justify-between rounded-xl border border-border bg-background px-3 text-sm text-text"
        >
          <span className="truncate">{organization}</span>
          <span className="ml-3 shrink-0 rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
            {plan}
          </span>
        </div>
        <p className="mt-2 text-sm leading-5 text-muted">This project will belong to this organization.</p>
      </FormRow>

      <FormRow label="Project name" htmlFor={`${id}-project-name`}>
        <input
          id={`${id}-project-name`}
          name="projectName"
          type="text"
          maxLength={80}
          value={projectName}
          onChange={(event) => setProjectName(event.target.value)}
          aria-invalid={errors.projectName ? true : undefined}
          aria-describedby={errors.projectName ? `${id}-project-error` : undefined}
          className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-text outline-none placeholder:text-muted focus:border-accent-end focus:ring-2 focus:ring-accent-end/20"
        />
        {errors.projectName ? <FieldError id={`${id}-project-error`}>{errors.projectName}</FieldError> : null}
      </FormRow>

      <FormRow label="Database">
        <div className="flex items-start gap-3 rounded-xl border border-border bg-background p-3">
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-start/10 text-accent-end"><Database aria-hidden="true" className="size-4" /></span>
          <p className="text-sm leading-5 text-muted">This saves the project in your console. Its dedicated database and credentials will be provisioned in a later step.</p>
        </div>
      </FormRow>

      <FormRow label="Region" htmlFor={`${id}-region`}>
        <select
          id={`${id}-region`}
          name="region"
          value={region}
          onChange={(event) => setRegion(event.target.value)}
          className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-text outline-none focus:border-accent-end focus:ring-2 focus:ring-accent-end/20"
        >
          <option value="us-east">Americas · US East</option>
          <option value="us-west">Americas · US West</option>
          <option value="eu-west">Europe · West</option>
          <option value="ap-southeast">Asia Pacific · Southeast</option>
        </select>
        <p className="mt-2 text-sm leading-5 text-muted">Choose the region closest to your users.</p>
      </FormRow>

      <fieldset className="grid gap-3 border-b border-border px-5 py-5 sm:grid-cols-[minmax(130px,1fr)_minmax(0,2fr)] sm:gap-6 sm:px-6">
        <legend className="float-left w-full pt-1 text-sm font-medium text-text sm:float-none sm:w-auto">
          Data access
        </legend>
        <div className="space-y-4">
          <ToggleOption
            id={`${id}-api`}
            checked={dataApi}
            onChange={setDataApi}
            title="Enable generated REST API"
            description="Query your database through API endpoints."
          />
          <ToggleOption
            id={`${id}-auto-api`}
            checked={autoApi}
            onChange={setAutoApi}
            title="Grant API access to new tables automatically"
            description="New tables can be exposed through the generated API."
          />
          <ToggleOption
            id={`${id}-rls`}
            checked={autoRls}
            onChange={setAutoRls}
            title="Enable row level security on new tables"
            description="Add row level security to new tables by default."
          />
        </div>
      </fieldset>

      <div className="flex flex-col-reverse gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link
          href="/organization/new"
          className="inline-flex h-10 items-center justify-center rounded-full border border-border px-4 text-sm font-medium text-text transition hover:bg-surface-raised"
        >
          Back
        </Link>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-accent-start to-accent-end px-5 text-sm font-semibold text-text transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-end"
        >
          {submitting ? "Creating…" : "Create project"}
        </button>
      </div>
      <p role="status" aria-live="polite" className="px-5 pb-4 text-sm text-muted sm:px-6">
        {notice}
      </p>
    </form>
  );
}

function FormRow({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-3 border-b border-border px-5 py-5 sm:grid-cols-[minmax(130px,1fr)_minmax(0,2fr)] sm:gap-6 sm:px-6">
      {htmlFor ? (
        <label htmlFor={htmlFor} className="pt-2 text-sm font-medium text-text">
          {label}
        </label>
      ) : (
        <p className="pt-2 text-sm font-medium text-text">{label}</p>
      )}
      <div>{children}</div>
    </div>
  );
}

function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-2 text-sm text-red-700">
      {children}
    </p>
  );
}

function ToggleOption({
  id,
  checked,
  onChange,
  title,
  description,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  title: string;
  description: string;
}) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-1 size-4 shrink-0 accent-fuchsia-500"
      />
      <span>
        <span className="block text-sm font-medium text-text">{title}</span>
        <span className="mt-0.5 block text-sm leading-5 text-muted">{description}</span>
      </span>
    </label>
  );
}
