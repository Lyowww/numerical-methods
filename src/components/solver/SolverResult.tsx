"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FormulaBlock } from "@/components/math/MathDisplay";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { useTranslations } from "@/components/layout/LocaleProvider";
import { resolveError } from "@/lib/use-error-message";

interface SolverResultViewProps {
  success: boolean;
  error?: string;
  warnings?: { message: string }[];
  summary?: string;
  finalAnswer?: string;
  convergenceNotes?: string;
  formulas?: string[];
  children?: React.ReactNode;
  printId?: string;
}

export function SolverResultView({
  success,
  error,
  warnings,
  summary,
  finalAnswer,
  convergenceNotes,
  formulas,
  children,
  printId = "solver-result",
}: SolverResultViewProps) {
  const t = useTranslations();

  if (!success && error) {
    return (
      <Card className="border-destructive/40 bg-destructive/5 overflow-hidden">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3 text-destructive">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <p className="text-sm leading-relaxed pt-1">{error}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!success) return null;

  return (
    <div id={printId} className="space-y-6 print:space-y-4">
      {finalAnswer && (
        <Card className="overflow-hidden border-primary/30 bg-gradient-to-br from-primary/8 via-primary/4 to-transparent">
          <CardContent className="pt-6 pb-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="min-w-0 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t.solver.finalAnswer}
                </p>
                <p className="answer-highlight break-all">{finalAnswer}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {warnings && warnings.length > 0 && (
        <Card className="border-warning/40 bg-warning/5">
          <CardContent className="pt-6 space-y-3">
            {warnings.map((w, i) => (
              <div key={i} className="flex items-start gap-3 text-warning">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed">{resolveError(t.errors, w.message) ?? w.message}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {formulas && formulas.length > 0 && <FormulaBlock formulas={formulas} title={t.theory.formulas} />}

      {children}

      {convergenceNotes && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">{t.solver.convergenceNotes}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-foreground/90">{convergenceNotes}</p>
          </CardContent>
        </Card>
      )}

      {summary && (
        <Card className="bg-muted/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">{t.solver.summary}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed whitespace-pre-line text-foreground/90">{summary}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
