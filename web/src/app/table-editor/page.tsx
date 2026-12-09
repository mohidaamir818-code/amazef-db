import type { Metadata } from "next";
import { Suspense } from "react";
import { TableEditor } from "@/components/table-editor";
import { site } from "@/config/site";
import { redirect } from "next/navigation";
import { requirePageProjectAccess } from "@/lib/auth-pages";

export const metadata: Metadata = {
  title: `Table Editor · ${site.name}`,
  description: "Browse tables and columns defined by your SQL migrations.",
};

export default function TableEditorPage({
  searchParams,
}: {
  searchParams: Promise<{ projectId?: string }>;
}) {
  return <Suspense fallback={<div className="min-h-screen bg-background" />}><TableEditorPageContent searchParams={searchParams} /></Suspense>;
}

async function TableEditorPageContent({ searchParams }: {
  searchParams: Promise<{ projectId?: string }>;
}) {
  const params = await searchParams;
  if (!params.projectId) redirect("/dashboard");
  const { project, organization } = await requirePageProjectAccess(params.projectId);

  return <TableEditor organization={organization.name} project={project.name} projectId={project.id} />;
}
