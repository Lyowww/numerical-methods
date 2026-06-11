import { notFound } from "next/navigation";
import { getTopicBySlug } from "@/data/topics";
import { TheoryPageClient } from "./TheoryPageClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const { topics } = await import("@/data/topics");
  return topics.map((t) => ({ slug: t.slug }));
}

export default async function TheoryPage({ params }: PageProps) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) notFound();

  return <TheoryPageClient slug={slug} topic={topic} />;
}
