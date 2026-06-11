"use client";

import { type TheorySection } from "@/lib/i18n/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FormulaBlock } from "@/components/math/MathDisplay";
import { Badge } from "@/components/ui/badge";
import { useTranslations } from "@/components/layout/LocaleProvider";
import {
  BookOpen,
  Lightbulb,
  ListOrdered,
  TrendingUp,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface TheoryContentProps {
  theory: TheorySection;
  title: string;
}

function TheorySectionCard({
  icon: Icon,
  title,
  children,
  accent = "primary",
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
  accent?: "primary" | "success" | "warning";
}) {
  const accentClasses = {
    primary: "text-primary bg-primary/10",
    success: "text-success bg-success/10",
    warning: "text-warning bg-warning/10",
  };

  return (
    <Card className="theory-section-card overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg", accentClasses[accent])}>
            <Icon className="h-4 w-4" />
          </div>
          <CardTitle className="text-base">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export function TheoryContent({ theory, title }: TheoryContentProps) {
  const t = useTranslations();

  return (
    <article className="space-y-8 max-w-4xl">
      <header className="space-y-3">
        <Badge>{t.theory.badge}</Badge>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">{title}</h1>
      </header>

      <TheorySectionCard icon={BookOpen} title={t.theory.definition}>
        <p className="text-[0.9375rem] leading-7 text-foreground/90 whitespace-pre-line">{theory.definition}</p>
      </TheorySectionCard>

      <TheorySectionCard icon={Lightbulb} title={t.theory.idea} accent="warning">
        <p className="text-[0.9375rem] leading-7 text-foreground/90 whitespace-pre-line">{theory.idea}</p>
      </TheorySectionCard>

      <TheorySectionCard icon={ListOrdered} title={t.theory.algorithm}>
        <ol className="space-y-0">
          {theory.algorithm.map((step, i) => (
            <li key={i} className="algorithm-step">
              <span className="algorithm-step-number">{i + 1}</span>
              <span className="text-[0.9375rem] leading-7 pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </TheorySectionCard>

      <FormulaBlock formulas={theory.formulas} title={t.theory.formulas} />

      <TheorySectionCard icon={TrendingUp} title={t.theory.convergence} accent="success">
        <p className="text-[0.9375rem] leading-7 text-foreground/90 whitespace-pre-line">{theory.convergence}</p>
      </TheorySectionCard>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="border-success/20 bg-success/5">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <ThumbsUp className="h-4 w-4 text-success" />
              <CardTitle className="text-base text-success">{t.theory.pros}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {theory.pros.map((p, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                  {p}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card className="border-destructive/20 bg-destructive/5">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <ThumbsDown className="h-4 w-4 text-destructive" />
              <CardTitle className="text-base text-destructive">{t.theory.cons}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {theory.cons.map((c, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                  {c}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </article>
  );
}
