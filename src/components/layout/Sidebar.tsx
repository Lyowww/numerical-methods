"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { topics, type TopicCategory } from "@/data/topics";
import { cn } from "@/lib/utils";
import { BookOpen, Calculator, Layers } from "lucide-react";
import { useTranslations } from "./LocaleProvider";

const categories: TopicCategory[] = ["nonlinear", "linear-systems", "eigenvalues"];

const categoryIcons: Record<TopicCategory, React.ComponentType<{ className?: string }>> = {
  nonlinear: Calculator,
  "linear-systems": Layers,
  eigenvalues: BookOpen,
};

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  const t = useTranslations();

  return (
    <aside
      className={cn(
        "flex flex-col gap-6 overflow-y-auto border-r border-border/80 p-4 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]",
        "bg-[var(--sidebar-bg)] backdrop-blur-md",
        className
      )}
    >
      <nav className="space-y-7">
        {categories.map((cat) => {
          const Icon = categoryIcons[cat];
          return (
            <div key={cat}>
              <h3 className="mb-3 flex items-center gap-2 px-2 text-[0.6875rem] font-bold uppercase tracking-widest text-muted-foreground">
                <Icon className="h-3.5 w-3.5 text-primary/70" />
                {t.categories[cat]}
              </h3>
              <ul className="space-y-1">
                {topics
                  .filter((topic) => topic.category === cat)
                  .map((topic) => {
                    const msg = t.topics[topic.slug];
                    const theoryActive = pathname === `/theory/${topic.slug}`;
                    const solverActive = pathname === `/solver/${topic.solverSlug ?? topic.slug}`;
                    const active = theoryActive || solverActive;

                    return (
                      <li key={topic.id}>
                        <Link
                          href={
                            topic.hasSolver
                              ? `/solver/${topic.solverSlug}`
                              : `/theory/${topic.slug}`
                          }
                          className={cn(
                            "group flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-sm transition-all",
                            "hover:bg-accent/80",
                            active
                              ? "bg-primary/12 text-primary shadow-sm ring-1 ring-primary/15"
                              : "text-foreground/85"
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors",
                              active
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                            )}
                          >
                            {topic.id}
                          </span>
                          <span className="line-clamp-2 leading-snug">
                            {msg?.shortTitle ?? topic.slug}
                          </span>
                        </Link>
                        {topic.hasSolver && (
                          <div className="ml-10 mt-1 flex gap-3">
                            <Link
                              href={`/theory/${topic.slug}`}
                              className={cn(
                                "flex items-center gap-1 text-xs transition-colors hover:text-foreground",
                                theoryActive
                                  ? "text-primary font-semibold"
                                  : "text-muted-foreground"
                              )}
                            >
                              <BookOpen className="h-3 w-3" />
                              {t.home.theoryLink}
                            </Link>
                            <Link
                              href={`/solver/${topic.solverSlug}`}
                              className={cn(
                                "flex items-center gap-1 text-xs transition-colors hover:text-foreground",
                                solverActive
                                  ? "text-primary font-semibold"
                                  : "text-muted-foreground"
                              )}
                            >
                              <Calculator className="h-3 w-3" />
                              {t.home.solverLink}
                            </Link>
                          </div>
                        )}
                      </li>
                    );
                  })}
              </ul>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
