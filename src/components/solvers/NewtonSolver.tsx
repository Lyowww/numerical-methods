"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SolverActions } from "@/components/solver/SolverActions";
import { SolverInputCard, SolverResultTable } from "@/components/solver/SolverInputCard";
import { SolverResultView } from "@/components/solver/SolverResult";
import { IterationTable } from "@/components/solver/IterationTable";
import { solveNewton } from "@/lib/solvers/newton";
import { solverExamples } from "@/data/examples";
import { buildSolutionText, copyToClipboard, printResult } from "@/lib/solver-utils";
import { useTranslations } from "@/components/layout/LocaleProvider";
import { resolveError } from "@/lib/use-error-message";

export function NewtonSolver() {
  const t = useTranslations();
  const [fExpr, setFExpr] = useState("");
  const [fpExpr, setFpExpr] = useState("");
  const [x0, setX0] = useState("");
  const [epsilon, setEpsilon] = useState("0.0001");
  const [maxIterations, setMaxIterations] = useState("20");
  const [result, setResult] = useState<ReturnType<typeof solveNewton> | null>(null);

  const handleSolve = () => {
    const res = solveNewton({
      fExpr,
      fpExpr: fpExpr || undefined,
      x0: Number(x0),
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
          <div className="sm:col-span-2 space-y-2">
            <Label>{t.solver.labels.fp}</Label>
            <Input value={fpExpr} onChange={(e) => setFpExpr(e.target.value)} placeholder="2*x" />
          </div>
          <div className="space-y-2"><Label>{t.solver.labels.x0}</Label><Input value={x0} onChange={(e) => setX0(e.target.value)} /></div>
          <div className="space-y-2"><Label>{t.solver.labels.epsilon}</Label><Input value={epsilon} onChange={(e) => setEpsilon(e.target.value)} /></div>
          <div className="space-y-2"><Label>{t.solver.labels.maxIterations}</Label><Input value={maxIterations} onChange={(e) => setMaxIterations(e.target.value)} /></div>
        </div>
      </SolverInputCard>

      <SolverActions
        onSolve={handleSolve}
        onClear={() => { setFExpr(""); setFpExpr(""); setX0(""); setResult(null); }}
        onFillExample={() => { const ex = solverExamples.newton; setFExpr(String(ex.values.fExpr)); setFpExpr(String(ex.values.fpExpr)); setX0(String(ex.values.x0)); setEpsilon(String(ex.values.epsilon)); setMaxIterations(String(ex.values.maxIterations)); }}
        onCopy={() => result?.success && copyToClipboard(buildSolutionText([result.finalAnswer ?? "", result.summary, result.convergenceNotes ?? ""]))}
        onPrint={() => printResult("solver-result")}
      />

      {result && (
        <SolverResultView {...result}>
          {result.success && (
            <SolverResultTable title={t.solver.iterationTable}>
                <IterationTable
                  headers={["n", "xₙ", "f(xₙ)", "f'(xₙ)", "xₙ₊₁", "error"]}
                  rows={result.steps.map((s) => [s.n, s.x, s.fx, s.fpx, s.xNext, s.error])}
                />
            </SolverResultTable>
          )}
        </SolverResultView>
      )}
    </div>
  );
}
