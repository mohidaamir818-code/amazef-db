import "server-only";
import { notFound, redirect } from "next/navigation";
import { AuthError, requireAdmin, requireOrganizationAccess, requireProjectAccess, requireUser } from "@/lib/auth";

export async function requirePageUser() {
  try {
    return await requireUser();
  } catch (error) {
    if (error instanceof AuthError && error.status === 401) redirect("/sign-in");
    throw error;
  }
}

export async function requirePageAdmin() {
  try {
    return await requireAdmin();
  } catch (error) {
    if (error instanceof AuthError && error.status === 401) redirect("/sign-in");
    if (error instanceof AuthError && error.status === 403) redirect("/dashboard");
    throw error;
  }
}

export async function requirePageOrganizationAccess(organizationId: string) {
  try {
    return await requireOrganizationAccess(organizationId);
  } catch (error) {
    if (error instanceof AuthError && error.status === 401) redirect("/sign-in");
    if (error instanceof AuthError && error.status === 404) notFound();
    throw error;
  }
}

export async function requirePageProjectAccess(projectId: string) {
  try {
    return await requireProjectAccess(projectId);
  } catch (error) {
    if (error instanceof AuthError && error.status === 401) redirect("/sign-in");
    if (error instanceof AuthError && (error.status === 403 || error.status === 404)) notFound();
    throw error;
  }
}
