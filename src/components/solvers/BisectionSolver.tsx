"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SolverActions } from "@/components/solver/SolverActions";
import { SolverInputCard, SolverResultTable } from "@/components/solver/SolverInputCard";
import { SolverResultView } from "@/components/solver/SolverResult";
import { IterationTable } from "@/components/solver/IterationTable";
import { solveBisection } from "@/lib/solvers/bisection";
import { solverExamples } from "@/data/examples";
import { buildSolutionText, copyToClipboard, printResult } from "@/lib/solver-utils";
import { useTranslations } from "@/components/layout/LocaleProvider";
import { resolveError } from "@/lib/use-error-message";

export function BisectionSolver() {
  const t = useTranslations();
  const [fExpr, setFExpr] = useState("");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [epsilon, setEpsilon] = useState("0.0001");
  const [maxIterations, setMaxIterations] = useState("50");
  const [result, setResult] = useState<ReturnType<typeof solveBisection> | null>(null);

  const handleSolve = () => {
    const res = solveBisection({
      fExpr,
      a: Number(a),
      b: Number(b),
      epsilon: Number(epsilon),
      maxIterations: Number(maxIterations),
    });
    setResult({
      ...res,
      error: resolveError(t.errors, res.error),
    });
  };

  const handleCopy = () => {
    if (!result?.success) return;
    copyToClipboard(
      buildSolutionText([result.finalAnswer ?? "", result.summary, result.convergenceNotes ?? ""])
    );
  };

  return (
    <div className="space-y-6">
      <SolverInputCard title={t.solver.inputTitle}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2 space-y-2">
            <Label>{t.solver.labels.f}</Label>
            <Input value={fExpr} onChange={(e) => setFExpr(e.target.value)} placeholder="x^3 - x - 2" />
          </div>
          <div className="space-y-2"><Label>{t.solver.labels.a}</Label><Input value={a} onChange={(e) => setA(e.target.value)} /></div>
          <div className="space-y-2"><Label>{t.solver.labels.b}</Label><Input value={b} onChange={(e) => setB(e.target.value)} /></div>
          <div className="space-y-2"><Label>{t.solver.labels.epsilon}</Label><Input value={epsilon} onChange={(e) => setEpsilon(e.target.value)} /></div>
          <div className="space-y-2"><Label>{t.solver.labels.maxIterations}</Label><Input value={maxIterations} onChange={(e) => setMaxIterations(e.target.value)} /></div>
        </div>
      </SolverInputCard>

      <SolverActions
        onSolve={handleSolve}
        onClear={() => { setFExpr(""); setA(""); setB(""); setResult(null); }}
        onFillExample={() => { const ex = solverExamples.bisection; setFExpr(String(ex.values.fExpr)); setA(String(ex.values.a)); setB(String(ex.values.b)); setEpsilon(String(ex.values.epsilon)); setMaxIterations(String(ex.values.maxIterations)); }}
        onCopy={handleCopy}
        onPrint={() => printResult("solver-result")}
      />

      {result && (
        <SolverResultView {...result}>
          {result.success && (
            <SolverResultTable title={t.solver.iterationTable}>
                <IterationTable
                  headers={["n", "aₙ", "bₙ", "xₙ", "f(xₙ)", "interval", "error"]}
                  rows={result.steps.map((s) => [s.n, s.a, s.b, s.x, s.fx, s.intervalLength, s.errorEstimate])}
                />
            </SolverResultTable>
          )}
        </SolverResultView>
      )}
    </div>
  );
}
