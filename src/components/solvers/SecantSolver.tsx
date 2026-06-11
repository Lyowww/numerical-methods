"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SolverActions } from "@/components/solver/SolverActions";
import { SolverInputCard, SolverResultTable } from "@/components/solver/SolverInputCard";
import { SolverResultView } from "@/components/solver/SolverResult";
import { IterationTable } from "@/components/solver/IterationTable";
import { solveSecant } from "@/lib/solvers/secant";
import { solverExamples } from "@/data/examples";
import { buildSolutionText, copyToClipboard, printResult } from "@/lib/solver-utils";
import { useTranslations } from "@/components/layout/LocaleProvider";
import { resolveError } from "@/lib/use-error-message";

export function SecantSolver() {
  const t = useTranslations();
  const [fExpr, setFExpr] = useState("");
  const [x0, setX0] = useState("");
  const [x1, setX1] = useState("");
  const [epsilon, setEpsilon] = useState("0.0001");
  const [maxIterations, setMaxIterations] = useState("20");
  const [result, setResult] = useState<ReturnType<typeof solveSecant> | null>(null);

  const handleSolve = () => {
    const res = solveSecant({
      fExpr,
      x0: Number(x0),
      x1: Number(x1),
      epsilon: Number(epsilon),
      maxIterations: Number(maxIterations),
    });
    setResult({ ...res, error: resolveError(t.errors, res.error) });
  };

  return (
    <div className="space-y-6">
      <SolverInputCard title={t.solver.inputTitle}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2 space-y-2">
            <Label>{t.solver.labels.f}</Label>
            <Input value={fExpr} onChange={(e) => setFExpr(e.target.value)} placeholder="x^2 - 2" />
          </div>
          <div className="space-y-2"><Label>{t.solver.labels.x0}</Label><Input value={x0} onChange={(e) => setX0(e.target.value)} /></div>
          <div className="space-y-2"><Label>{t.solver.labels.x1}</Label><Input value={x1} onChange={(e) => setX1(e.target.value)} /></div>
          <div className="space-y-2"><Label>{t.solver.labels.epsilon}</Label><Input value={epsilon} onChange={(e) => setEpsilon(e.target.value)} /></div>
          <div className="space-y-2"><Label>{t.solver.labels.maxIterations}</Label><Input value={maxIterations} onChange={(e) => setMaxIterations(e.target.value)} /></div>
        </div>
      </SolverInputCard>

      <SolverActions
        onSolve={handleSolve}
        onClear={() => { setFExpr(""); setX0(""); setX1(""); setResult(null); }}
        onFillExample={() => { const ex = solverExamples.secant; setFExpr(String(ex.values.fExpr)); setX0(String(ex.values.x0)); setX1(String(ex.values.x1)); setEpsilon(String(ex.values.epsilon)); setMaxIterations(String(ex.values.maxIterations)); }}
        onCopy={() => result?.success && copyToClipboard(buildSolutionText([result.finalAnswer ?? "", result.summary]))}
        onPrint={() => printResult("solver-result")}
      />

      {result && (
        <SolverResultView {...result}>
          {result.success && (
            <SolverResultTable title={t.solver.iterationTable}>
                <IterationTable
                  headers={["n", "xₙ₋₁", "xₙ", "f(xₙ₋₁)", "f(xₙ)", "xₙ₊₁", "error"]}
                  rows={result.steps.map((s) => [s.n, s.xPrev, s.x, s.fxPrev, s.fx, s.xNext, s.error])}
                />
            </SolverResultTable>
          )}
        </SolverResultView>
      )}
    </div>
  );
}
