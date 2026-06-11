"use client";

import { Button } from "@/components/ui/button";
import { Copy, Eraser, FileDown, Sparkles, Play } from "lucide-react";
import { useTranslations } from "@/components/layout/LocaleProvider";

interface SolverActionsProps {
  onSolve: () => void;
  onClear: () => void;
  onFillExample: () => void;
  onCopy: () => void;
  onPrint: () => void;
  solving?: boolean;
}

export function SolverActions({
  onSolve,
  onClear,
  onFillExample,
  onCopy,
  onPrint,
  solving,
}: SolverActionsProps) {
  const t = useTranslations();

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border/80 bg-muted/30 p-3">
      <Button onClick={onSolve} disabled={solving} className="gap-2">
        <Play className="h-4 w-4" />
        {solving ? t.solver.solving : t.solver.solve}
      </Button>
      <Button variant="secondary" onClick={onFillExample}>
        <Sparkles className="h-4 w-4" />
        {t.solver.fillExample}
      </Button>
      <div className="hidden sm:block h-6 w-px bg-border mx-1" />
      <Button variant="outline" onClick={onClear} size="sm">
        <Eraser className="h-4 w-4" />
        {t.solver.clear}
      </Button>
      <Button variant="outline" onClick={onCopy} size="sm">
        <Copy className="h-4 w-4" />
        {t.solver.copy}
      </Button>
      <Button variant="outline" onClick={onPrint} size="sm">
        <FileDown className="h-4 w-4" />
        {t.solver.print}
      </Button>
    </div>
  );
}
