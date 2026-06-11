"use client";

import { useTranslations } from "@/components/layout/LocaleProvider";

export function useErrorMessage(errorKey?: string, fallback?: string): string | undefined {
  const t = useTranslations();
  if (!errorKey) return fallback;
  return t.errors[errorKey] ?? fallback ?? errorKey;
}

export function resolveError(
  errors: Record<string, string>,
  error?: string
): string | undefined {
  if (!error) return undefined;
  return errors[error] ?? error;
}
