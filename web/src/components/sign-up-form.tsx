"use client";

import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { csrfFetch } from "@/lib/csrf-client";

type FieldName = "name" | "email" | "password" | "confirm";

const inputClassName =
  "w-full rounded-xl border border-border bg-background px-3 py-3 text-text placeholder:text-muted";

export function SignUpForm() {
  const router = useRouter();
  const formId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [requestError, setRequestError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Partial<Record<FieldName, string>> = {};
    if (name.trim().length < 1 || name.trim().length > 80) {
      next.name = "Enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (password.length < 12 || password.length > 128) {
      next.password = "Use 12 to 128 characters.";
    }
    if (confirm !== password) {
      next.confirm = "Passwords do not match.";
    }
    setErrors(next);
    setRequestError("");
    if (Object.keys(next).length > 0) {
      return;
    }
    setSubmitting(true);
    try {
      const response = await csrfFetch("/api/auth/sign-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, confirm }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setRequestError(result.error ?? "Could not create your account.");
        return;
      }
      router.push("/organization/new");
      router.refresh();
    } catch (error) {
      setRequestError(error instanceof Error ? error.message : "Could not create your account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit} noValidate>
      <Field
        id={`${formId}-name`}
        label="Name"
        type="text"
        autoComplete="name"
        value={name}
        error={errors.name}
        onChange={setName}
      />
      <Field
        id={`${formId}-email`}
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        error={errors.email}
        onChange={setEmail}
      />
      <PasswordField
        id={`${formId}-password`}
        label="Password"
        autoComplete="new-password"
        value={password}
        shown={showPassword}
        error={errors.password}
        onChange={setPassword}
        onToggle={() => setShowPassword((current) => !current)}
      />
      <PasswordField
        id={`${formId}-confirm`}
        label="Confirm password"
        autoComplete="new-password"
        value={confirm}
        shown={showConfirm}
        error={errors.confirm}
        onChange={setConfirm}
        onToggle={() => setShowConfirm((current) => !current)}
      />
      {requestError ? <p role="alert" className="text-sm text-red-700">{requestError}</p> : null}
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-accent-start to-accent-end px-4 py-3 text-sm font-semibold text-text"
      >
        {submitting ? "Creating account…" : "Start project"}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  type,
  autoComplete,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  type: "text" | "email";
  autoComplete: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-text">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClassName} mt-2`}
      />
      {error ? (
        <p id={errorId} className="mt-2 text-sm text-text">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function PasswordField({
  id,
  label,
  autoComplete,
  value,
  shown,
  error,
  onChange,
  onToggle,
}: {
  id: string;
  label: string;
  autoComplete: string;
  value: string;
  shown: boolean;
  error?: string;
  onChange: (value: string) => void;
  onToggle: () => void;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-text">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          name={id}
          type={shown ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
          className={`${inputClassName} pr-12`}
        />
        <button
          type="button"
          className="absolute top-1/2 right-2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted"
          aria-pressed={shown}
          aria-label={shown ? `Hide ${label}` : `Show ${label}`}
          onClick={onToggle}
        >
          {shown ? <EyeOff aria-hidden="true" className="size-4" /> : <Eye aria-hidden="true" className="size-4" />}
        </button>
      </div>
      {error ? (
        <p id={errorId} className="mt-2 text-sm text-text">
          {error}
        </p>
      ) : null}
    </div>
  );
}
