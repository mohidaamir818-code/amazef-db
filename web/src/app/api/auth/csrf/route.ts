import { appendCsrfCookie, createOpaqueToken } from "@/lib/auth";

export async function GET() {
  const csrfToken = createOpaqueToken();
  const response = Response.json({ csrfToken }, { headers: { "Cache-Control": "no-store" } });
  appendCsrfCookie(response, csrfToken);
  return response;
}
