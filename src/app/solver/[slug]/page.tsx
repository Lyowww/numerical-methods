import { notFound } from "next/navigation";
import { solverSlugs } from "@/data/solvers";
import { SolverPageClient } from "./SolverPageClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return solverSlugs.map((slug) => ({ slug }));
}

export default async function SolverPage({ params }: PageProps) {
  const { slug } = await params;
  if (!(solverSlugs as readonly string[]).includes(slug)) notFound();
  return <SolverPageClient slug={slug} />;
}
