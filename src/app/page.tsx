"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { topics, type TopicCategory } from "@/data/topics";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, BookOpen, Calculator, GraduationCap, ArrowRight, Sparkles } from "lucide-react";
import { useTranslations } from "@/components/layout/LocaleProvider";
import { cn } from "@/lib/utils";

const categories: TopicCategory[] = ["nonlinear", "linear-systems", "eigenvalues"];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const t = useTranslations();

  const filteredTopics = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return topics;
    return topics.filter((topic) => {
      const msg = t.topics[topic.slug];
      if (!msg) return false;
      return (
        msg.title.toLowerCase().includes(q) ||
        msg.shortTitle.toLowerCase().includes(q) ||
        msg.description.toLowerCase().includes(q) ||
        msg.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [search, t]);

  return (
    <div className="space-y-12">
      <section className="hero-gradient relative overflow-hidden rounded-2xl border border-border/80 p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-indigo-400/10 blur-3xl" />
        <div className="relative max-w-3xl space-y-5">
          <Badge className="gap-1.5">
            <Sparkles className="h-3 w-3" />
            {t.home.badge}
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15]">
            {t.home.title}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            {t.home.subtitle}
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
            <GraduationCap className="h-4 w-4 shrink-0 text-primary" />
            <span>{t.meta.author}</span>
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <div className="relative max-w-lg">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t.home.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-11 bg-card shadow-sm"
          />
        </div>

        {categories.map((cat) => {
          const catTopics = filteredTopics.filter((topic) => topic.category === cat);
          if (catTopics.length === 0) return null;

          return (
            <div key={cat} className="space-y-5">
              <h2 className="section-title">{t.categories[cat]}</h2>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {catTopics.map((topic) => (
                  <TopicCard key={topic.id} topic={topic} />
                ))}
              </div>
            </div>
          );
        })}

        {filteredTopics.length === 0 && (
          <div className="rounded-xl border border-dashed border-border py-16 text-center">
            <p className="text-muted-foreground">
              «{search}» {t.home.noResults}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

function TopicCard({ topic }: { topic: (typeof topics)[0] }) {
  const t = useTranslations();
  const msg = t.topics[topic.slug];
  if (!msg) return null;

  return (
    <Card className="group relative overflow-hidden transition-all duration-200 hover:border-primary/35 hover:shadow-lg hover:shadow-primary/5">
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-primary/0 via-primary/60 to-primary/0 opacity-0 transition-opacity group-hover:opacity-100" />
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 text-primary font-bold text-sm ring-1 ring-primary/10">
            {topic.id}
          </div>
          <span className="text-2xl opacity-50 transition-opacity group-hover:opacity-80">
            {topic.icon}
          </span>
        </div>
        <CardTitle className="text-base leading-snug pt-1">{msg.title}</CardTitle>
        <CardDescription className="line-clamp-2 leading-relaxed">{msg.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-3 pt-0">
        <Link
          href={`/theory/${topic.slug}`}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium",
            "text-primary bg-primary/8 hover:bg-primary/12 transition-colors"
          )}
        >
          <BookOpen className="h-4 w-4" />
          {t.home.theoryLink}
          <ArrowRight className="h-3 w-3 opacity-60 group-hover:translate-x-0.5 transition-transform" />
        </Link>
        {topic.hasSolver && (
          <Link
            href={`/solver/${topic.solverSlug}`}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium",
              "text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
            )}
          >
            <Calculator className="h-4 w-4" />
            {t.home.solverLink}
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
