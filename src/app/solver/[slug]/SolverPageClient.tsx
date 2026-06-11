"use client";

import Link from "next/link";
import { topics } from "@/data/topics";
import { SolverRegistry } from "@/components/solvers/SolverRegistry";
import { Button } from "@/components/ui/button";
import { BookOpen, Calculator } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useTranslations } from "@/components/layout/LocaleProvider";

export function SolverPageClient({ slug }: { slug: string }) {
  const t = useTranslations();
  const topic = topics.find((item) => item.solverSlug === slug);
  const topicMsg = topic ? t.topics[topic.slug] : undefined;

  return (
    <div className="space-y-8 max-w-4xl">
      <header className="space-y-4 border-b border-border/60 pb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <Badge className="gap-1.5">
              <Calculator className="h-3 w-3" />
              {t.solver.badge}
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
              {topicMsg?.title ?? slug}
            </h1>
            {topicMsg && (
              <p className="text-muted-foreground max-w-2xl leading-relaxed">{topicMsg.description}</p>
            )}
          </div>
          {topic && (
            <Link href={`/theory/${topic.slug}`} className="no-print shrink-0">
              <Button variant="outline" className="gap-2">
                <BookOpen className="h-4 w-4" />
                {t.solver.viewTheory}
              </Button>
            </Link>
          )}
        </div>
      </header>

      <SolverRegistry slug={slug} />
    </div>
  );
}
