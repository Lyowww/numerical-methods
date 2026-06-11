"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Calculator } from "lucide-react";
import { TheoryContent } from "@/components/theory/TheoryContent";
import { useLocale, useTranslations } from "@/components/layout/LocaleProvider";
import { getTheory } from "@/lib/i18n";
import type { Topic } from "@/data/topics";

interface TheoryPageClientProps {
  slug: string;
  topic: Topic;
}

export function TheoryPageClient({ slug, topic }: TheoryPageClientProps) {
  const { locale } = useLocale();
  const t = useTranslations();
  const theory = getTheory(locale, slug);
  const topicMsg = t.topics[slug];

  if (!theory || !topicMsg) {
    return <p className="text-muted-foreground">Not found</p>;
  }

  return (
    <div className="space-y-6">
      {topic.hasSolver && topic.solverSlug && (
        <div className="no-print flex justify-end">
          <Link href={`/solver/${topic.solverSlug}`}>
            <Button variant="outline" className="gap-2 shadow-sm">
              <Calculator className="h-4 w-4" />
              {t.theory.openSolver}
            </Button>
          </Link>
        </div>
      )}
      <TheoryContent theory={theory} title={topicMsg.title} />
    </div>
  );
}
