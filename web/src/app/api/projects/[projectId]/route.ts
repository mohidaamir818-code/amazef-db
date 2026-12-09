import { authErrorResponse, requireProjectAccess } from "@/lib/auth";

export async function GET(request: Request, context: { params: Promise<{ projectId: string }> }) {
  try {
    const { projectId } = await context.params;
    const { project, organization } = await requireProjectAccess(projectId, request);
    return Response.json({ project, organization }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return authErrorResponse(error);
  }
}
