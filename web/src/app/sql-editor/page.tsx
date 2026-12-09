import type { Metadata } from "next";
import { Suspense } from "react";
import { SqlEditor } from "@/components/sql-editor";
import { site } from "@/config/site";
import { redirect } from "next/navigation";
import { requirePageAdmin, requirePageProjectAccess } from "@/lib/auth-pages";

export const metadata: Metadata = {
  title: `SQL Editor · ${site.name}`,
  description: "Write queries, review query history, and inspect database results.",
};

export default function SqlEditorPage({
  searchParams,
}: {
  searchParams: Promise<{ projectId?: string }>;
}) {
  return <Suspense fallback={<div className="min-h-screen bg-background" />}><SqlEditorPageContent searchParams={searchParams} /></Suspense>;
}

async function SqlEditorPageContent({ searchParams }: {
  searchParams: Promise<{ projectId?: string }>;
}) {
  const params = await searchParams;
  await requirePageAdmin();
  if (!params.projectId) redirect("/dashboard");
  const { project, organization } = await requirePageProjectAccess(params.projectId);
  return <SqlEditor organization={organization.name} project={project.name} projectId={project.id} />;
}
