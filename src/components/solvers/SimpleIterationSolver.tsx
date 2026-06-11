"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SolverActions } from "@/components/solver/SolverActions";
import { SolverInputCard, SolverResultTable } from "@/components/solver/SolverInputCard";
import { SolverResultView } from "@/components/solver/SolverResult";
import { IterationTable } from "@/components/solver/IterationTable";
import { solveSimpleIteration } from "@/lib/solvers/simple-iteration";
import { solverExamples } from "@/data/examples";
import { buildSolutionText, copyToClipboard, printResult } from "@/lib/solver-utils";
import { useTranslations } from "@/components/layout/LocaleProvider";
import { resolveError } from "@/lib/use-error-message";

export function SimpleIterationSolver() {
  const t = useTranslations();
  const [gExpr, setGExpr] = useState("");
  const [x0, setX0] = useState("");
  const [epsilon, setEpsilon] = useState("0.0001");
  const [maxIterations, setMaxIterations] = useState("50");
  const [q, setQ] = useState("");
  const [result, setResult] = useState<ReturnType<typeof solveSimpleIteration> | null>(null);

  const handleSolve = () => {
    const res = solveSimpleIteration({
      gExpr,
      x0: Number(x0),
      epsilon: Number(epsilon),
      maxIterations: Number(maxIterations),
      q: q ? Number(q) : undefined,
    });
    setResult({ ...res, error: resolveError(t.errors, res.error) });
  };

  return (
    <div className="space-y-6">
      <SolverInputCard title={t.solver.inputTitle}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2 space-y-2">
            <Label>{t.solver.labels.g}</Label>
            <Input value={gExpr} onChange={(e) => setGExpr(e.target.value)} placeholder="cos(x)" />
          </div>
          <div className="space-y-2"><Label>{t.solver.labels.x0}</Label><Input value={x0} onChange={(e) => setX0(e.target.value)} /></div>
          <div className="space-y-2"><Label>{t.solver.labels.q}</Label><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="0.5" /></div>
          <div className="space-y-2"><Label>{t.solver.labels.epsilon}</Label><Input value={epsilon} onChange={(e) => setEpsilon(e.target.value)} /></div>
          <div className="space-y-2"><Label>{t.solver.labels.maxIterations}</Label><Input value={maxIterations} onChange={(e) => setMaxIterations(e.target.value)} /></div>
        </div>
      </SolverInputCard>

      <SolverActions
        onSolve={handleSolve}
        onClear={() => { setGExpr(""); setX0(""); setQ(""); setResult(null); }}
        onFillExample={() => { const ex = solverExamples["simple-iteration"]; Object.entries(ex.values).forEach(([k, v]) => { if (k === "gExpr") setGExpr(String(v)); if (k === "x0") setX0(String(v)); if (k === "epsilon") setEpsilon(String(v)); if (k === "maxIterations") setMaxIterations(String(v)); if (k === "q") setQ(String(v)); }); }}
        onCopy={() => result?.success && copyToClipboard(buildSolutionText([result.finalAnswer ?? "", result.summary, result.convergenceNotes ?? ""]))}
        onPrint={() => printResult("solver-result")}
      />

      {result && (
        <SolverResultView {...result}>
          {result.success && (
            <SolverResultTable title={t.solver.iterationTable}>
                <IterationTable
                  headers={["n", "xₙ", "xₙ₊₁", "|xₙ₊₁ − xₙ|"]}
                  rows={result.steps.map((s) => [s.n, s.x, s.xNext, s.diff])}
                />
            </SolverResultTable>
          )}
        </SolverResultView>
      )}
    </div>
  );
}
