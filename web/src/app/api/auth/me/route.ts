import { authErrorResponse, requireUser } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const user = await requireUser(request);
    return Response.json({ user: { id: user.id, email: user.email, fullName: user.fullName, isAdmin: user.isAdmin } }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return authErrorResponse(error);
  }
}
