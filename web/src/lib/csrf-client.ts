"use client";

const csrfCookieName = "amazef_console_csrf";

function readCsrfCookie(): string | undefined {
  if (typeof document === "undefined") return undefined;
  const entry = document.cookie.split(";").map((cookie) => cookie.trim()).find((cookie) => cookie.startsWith(`${csrfCookieName}=`));
  return entry ? decodeURIComponent(entry.slice(csrfCookieName.length + 1)) : undefined;
}

export async function csrfFetch(input: RequestInfo | URL, init: RequestInit = {}): Promise<Response> {
  let token = readCsrfCookie();
  if (!token) {
    const response = await fetch("/api/auth/csrf", { credentials: "same-origin", cache: "no-store" });
    if (!response.ok) throw new Error("Could not start a secure request. Refresh and try again.");
    const payload = await response.json() as { csrfToken?: string };
    token = payload.csrfToken;
  }
  if (!token) throw new Error("Could not start a secure request. Refresh and try again.");
  const headers = new Headers(init.headers);
  headers.set("X-CSRF-Token", token);
  return fetch(input, { ...init, headers, credentials: "same-origin" });
}
