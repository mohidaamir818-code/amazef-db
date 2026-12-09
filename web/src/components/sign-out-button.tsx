"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useState } from "react";
import { csrfFetch } from "@/lib/csrf-client";

export function SignOutButton() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    setError("");
    try {
      const response = await csrfFetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) {
        const result = await response.json() as { error?: string };
        setError(result.error ?? "Could not sign out.");
        return;
      }
      router.push("/sign-in");
      router.refresh();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not sign out.");
    } finally {
      setBusy(false);
    }
  }

  return <div className="mt-2 px-2"><button type="button" onClick={signOut} disabled={busy} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted hover:bg-surface-raised hover:text-text disabled:opacity-60"><LogOut aria-hidden="true" className="size-4" />{busy ? "Signing out…" : "Sign out"}</button>{error ? <p role="alert" className="mt-1 text-xs text-red-700">{error}</p> : null}</div>;
}
