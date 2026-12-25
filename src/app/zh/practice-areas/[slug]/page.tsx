import { notFound } from "next/navigation";
import { PracticeDetailView } from "@/views/PracticeDetailView";
import { practiceItemBySlug } from "@/data/practiceAreas";
import { practiceDetailMetadata, practiceStaticParams } from "@/lib/practiceRoutes";

export const dynamicParams = false;

export function generateStaticParams() {
  return practiceStaticParams();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return practiceDetailMetadata("zh", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!practiceItemBySlug(slug)) notFound();
  return <PracticeDetailView locale="zh" slug={slug} />;
}
