"use client";

import { Button } from "@/components/ui/button";
import { localeLabels, locales, type Locale } from "@/lib/i18n";
import { useLocale } from "./LocaleProvider";
import { Languages } from "lucide-react";

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  const next = locales.find((l) => l !== locale) ?? "en";

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setLocale(next as Locale)}
      className="gap-1.5 text-xs font-medium"
      aria-label={localeLabels[next]}
    >
      <Languages className="h-4 w-4" />
      <span className="hidden sm:inline">{localeLabels[next]}</span>
      <span className="sm:hidden">{next.toUpperCase()}</span>
    </Button>
  );
}
