"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MatrixInput } from "@/components/forms/MatrixInput";
import { VectorInput } from "@/components/forms/VectorInput";
import { SolverActions } from "@/components/solver/SolverActions";
import { SolverInputCard, SolverResultTable } from "@/components/solver/SolverInputCard";
import { SolverResultView } from "@/components/solver/SolverResult";
import { IterationTable, MatrixDisplay } from "@/components/solver/IterationTable";
import { solvePowerMethod } from "@/lib/solvers/power-method";
import { solveInversePower } from "@/lib/solvers/inverse-power";
import { solveJacobiRotation } from "@/lib/solvers/jacobi-rotation";
import { parseMatrix, parseVector } from "@/lib/math/parser";
import { solverExamples } from "@/data/examples";
import { ERRORS } from "@/lib/errors";
import { buildSolutionText, copyToClipboard, printResult, vectorToString } from "@/lib/solver-utils";
import { useTranslations } from "@/components/layout/LocaleProvider";
import { resolveError } from "@/lib/use-error-message";

type EigenSolverType = "power-method" | "inverse-power" | "jacobi-rotation";

interface EigenSolverProps {
  type: EigenSolverType;
}

export function EigenSolver({ type }: EigenSolverProps) {
  const t = useTranslations();
  const [matrixA, setMatrixA] = useState("");
  const [vectorX0, setVectorX0] = useState("");
  const [epsilon, setEpsilon] = useState("0.0001");
  const [maxIterations, setMaxIterations] = useState("50");
  const [result, setResult] = useState<{ success: boolean; error?: string; warnings?: { message: string }[]; summary?: string; finalAnswer?: string; convergenceNotes?: string; formulas?: string[]; steps: unknown[] } | null>(null);

  const handleSolve = () => {
    try {
      const A = parseMatrix(matrixA);
      if (type === "jacobi-rotation") {
        setResult(solveJacobiRotation({ A, epsilon: Number(epsilon), maxIterations: Number(maxIterations) }));
      } else {
        const x0 = parseVector(vectorX0);
        if (type === "power-method") {
          setResult(solvePowerMethod({ A, x0, epsilon: Number(epsilon), maxIterations: Number(maxIterations) }));
        } else {
          setResult(solveInversePower({ A, x0, epsilon: Number(epsilon), maxIterations: Number(maxIterations) }));
        }
      }
    } catch (e) {
      const key = e instanceof Error ? e.message : "PARSE_MATRIX";
      const errorKey = ERRORS[key as keyof typeof ERRORS] ?? ERRORS.PARSE_MATRIX;
      setResult({ success: false, error: resolveError(t.errors, errorKey), steps: [] });
    }
  };

  const fillExample = () => {
    const ex = solverExamples[type];
    if (!ex) return;
    setMatrixA(String(ex.values.A));
    if (ex.values.x0) setVectorX0(String(ex.values.x0));
    if (ex.values.epsilon) setEpsilon(String(ex.values.epsilon));
    if (ex.values.maxIterations) setMaxIterations(String(ex.values.maxIterations));
  };

  const renderTable = () => {
    if (!result?.success) return null;

    if (type === "power-method") {
      const steps = result.steps as { k: number; lambdaEstimate: number; error: number; xNormalized: number[] }[];
      const n = steps[0]?.xNormalized.length ?? 0;
      return (
        <IterationTable
          headers={["k", ...Array.from({ length: n }, (_, i) => `x${i + 1}`), "λ", "Սխալ"]}
          rows={steps.map((s) => [s.k, ...s.xNormalized, s.lambdaEstimate, s.error])}
        />
      );
    }

    if (type === "inverse-power") {
      const steps = result.steps as { k: number; muEstimate: number; lambdaEstimate: number; error: number; xNormalized: number[] }[];
      const n = steps[0]?.xNormalized.length ?? 0;
      return (
        <IterationTable
          headers={["k", ...Array.from({ length: n }, (_, i) => `x${i + 1}`), "μ", "λ", "Սխալ"]}
          rows={steps.map((s) => [s.k, ...s.xNormalized, s.muEstimate, s.lambdaEstimate, s.error])}
        />
      );
    }

    if (type === "jacobi-rotation") {
      const steps = result.steps as { k: number; i: number; j: number; phi: number; maxOffDiagonal: number; A: number[][]; eigenvalues: number[] }[];
      return (
        <div className="space-y-6">
          {steps.map((s, idx) => (
            <div key={idx} className="space-y-3 rounded-xl border border-border/60 bg-muted/20 p-4">
              <p className="text-sm font-medium text-foreground/90">
                Պտույտ {s.k + 1}: (i,j)=({s.i + 1},{s.j + 1}), φ={s.phi.toFixed(6)}, max off-diag={s.maxOffDiagonal.toExponential(4)}
              </p>
              <MatrixDisplay matrix={s.A} title="A^(k+1)" />
              <p className="text-sm font-mono text-primary/90">λ ≈ [{vectorToString(s.eigenvalues)}]</p>
            </div>
          ))}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-6">
      <SolverInputCard title={t.solver.inputTitle}>
        <div className="space-y-4">
          <MatrixInput label={t.solver.labels.matrixA} value={matrixA} onChange={setMatrixA} />
          {type !== "jacobi-rotation" && (
            <VectorInput label={t.solver.labels.vectorX0} value={vectorX0} onChange={setVectorX0} />
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label>{t.solver.labels.epsilon}</Label><Input value={epsilon} onChange={(e) => setEpsilon(e.target.value)} /></div>
            <div className="space-y-2"><Label>{t.solver.labels.maxIterations}</Label><Input value={maxIterations} onChange={(e) => setMaxIterations(e.target.value)} /></div>
          </div>
        </div>
      </SolverInputCard>

      <SolverActions
        onSolve={handleSolve}
        onClear={() => { setMatrixA(""); setVectorX0(""); setResult(null); }}
        onFillExample={fillExample}
        onCopy={() => result?.success && copyToClipboard(buildSolutionText([result.finalAnswer ?? "", result.summary ?? ""]))}
        onPrint={() => printResult("solver-result")}
      />

      {result && (
        <SolverResultView {...result}>
          {result.success && (
            <SolverResultTable title={t.solver.stepByStep}>{renderTable()}</SolverResultTable>
          )}
        </SolverResultView>
      )}
    </div>
  );
}
