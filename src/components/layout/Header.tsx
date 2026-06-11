"use client";

import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { useTranslations } from "./LocaleProvider";
import { GraduationCap, Home, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export function Header() {
  const t = useTranslations();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/75 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-3 min-w-0">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary via-primary to-indigo-400 text-primary-foreground font-bold text-sm shadow-md shadow-primary/25 transition-transform group-hover:scale-105">
            <span className="relative z-10">NM</span>
            <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
          <div className="min-w-0 hidden sm:block">
            <p className="font-semibold text-sm truncate tracking-tight">
              {t.meta.title.split("—")[0].trim()}
            </p>
            <p className="text-xs text-muted-foreground truncate">{t.home.subtitle.slice(0, 48)}…</p>
          </div>
        </Link>

        <nav className="flex items-center gap-0.5 sm:gap-1">
          <Link
            href="/"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
              pathname === "/" && "bg-primary/10 text-primary"
            )}
          >
            <Home className="h-4 w-4 sm:hidden" />
            <span className="hidden sm:inline">{t.nav.home}</span>
          </Link>
          <Link
            href="/theory/nonlinear-equation"
            className={cn(
              "hidden md:inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
              pathname.startsWith("/theory") && "bg-primary/10 text-primary"
            )}
          >
            <BookOpen className="h-4 w-4" />
            {t.nav.theory}
          </Link>
          <div className="ml-1 flex items-center gap-0.5 border-l border-border pl-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </nav>
      </div>
      <div className="border-t border-border/40 bg-muted/20 px-4 py-1.5">
        <p className="mx-auto max-w-7xl flex items-center gap-2 text-xs text-muted-foreground">
          <GraduationCap className="h-3.5 w-3.5 shrink-0 text-primary/70" />
          <span className="truncate">{t.meta.author}</span>
        </p>
      </div>
    </header>
  );
}
