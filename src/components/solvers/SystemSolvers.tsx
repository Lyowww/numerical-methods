"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MatrixInput } from "@/components/forms/MatrixInput";
import { VectorInput } from "@/components/forms/VectorInput";
import { SolverActions } from "@/components/solver/SolverActions";
import { SolverInputCard, SolverResultTable } from "@/components/solver/SolverInputCard";
import { SolverResultView } from "@/components/solver/SolverResult";
import { IterationTable } from "@/components/solver/IterationTable";
import { solveSimpleIterationSystem } from "@/lib/solvers/simple-iteration-system";
import { solveJacobi } from "@/lib/solvers/jacobi";
import { solveGaussSeidel } from "@/lib/solvers/gauss-seidel";
import { solveRichardson } from "@/lib/solvers/richardson";
import { solveLuCrout } from "@/lib/solvers/lu-crout";
import { parseMatrix, parseVector } from "@/lib/math/parser";
import { solverExamples } from "@/data/examples";
import { ERRORS } from "@/lib/errors";
import { buildSolutionText, copyToClipboard, printResult, vectorToString } from "@/lib/solver-utils";
import { useTranslations } from "@/components/layout/LocaleProvider";
import { resolveError } from "@/lib/use-error-message";
import { MatrixDisplay } from "@/components/solver/IterationTable";

type SystemSolverType = "simple-iteration-system" | "jacobi" | "gauss-seidel" | "richardson" | "lu-crout";

interface SystemSolverProps {
  type: SystemSolverType;
}

export function SystemSolver({ type }: SystemSolverProps) {
  const t = useTranslations();
  const [matrixA, setMatrixA] = useState("");
  const [matrixB, setMatrixB] = useState("");
  const [vectorC, setVectorC] = useState("");
  const [vectorB, setVectorB] = useState("");
  const [vectorX0, setVectorX0] = useState("");
  const [tau, setTau] = useState("0.2");
  const [epsilon, setEpsilon] = useState("0.0001");
  const [maxIterations, setMaxIterations] = useState("50");
  const [result, setResult] = useState<{ success: boolean; error?: string; warnings?: { message: string }[]; summary?: string; finalAnswer?: string; convergenceNotes?: string; formulas?: string[]; steps: unknown[] } | null>(null);

  const handleSolve = () => {
    try {
      if (type === "simple-iteration-system") {
        const B = parseMatrix(matrixB);
        const C = parseVector(vectorC);
        const x0 = parseVector(vectorX0);
        setResult(solveSimpleIterationSystem({ B, C, x0, epsilon: Number(epsilon), maxIterations: Number(maxIterations) }));
      } else if (type === "lu-crout") {
        const A = parseMatrix(matrixA);
        const b = parseVector(vectorB);
        setResult(solveLuCrout({ A, b }));
      } else {
        const A = parseMatrix(matrixA);
        const b = parseVector(vectorB);
        const x0 = parseVector(vectorX0);
        const params = { A, b, x0, epsilon: Number(epsilon), maxIterations: Number(maxIterations) };
        if (type === "jacobi") setResult(solveJacobi(params));
        else if (type === "gauss-seidel") setResult(solveGaussSeidel(params));
        else setResult(solveRichardson({ ...params, tau: Number(tau) }));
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
    if (ex.values.A) setMatrixA(String(ex.values.A));
    if (ex.values.B) setMatrixB(String(ex.values.B));
    if (ex.values.C) setVectorC(String(ex.values.C));
    if (ex.values.b) setVectorB(String(ex.values.b));
    if (ex.values.x0) setVectorX0(String(ex.values.x0));
    if (ex.values.tau) setTau(String(ex.values.tau));
    if (ex.values.epsilon) setEpsilon(String(ex.values.epsilon));
    if (ex.values.maxIterations) setMaxIterations(String(ex.values.maxIterations));
  };

  const renderTable = () => {
    if (!result?.success) return null;

    if (type === "simple-iteration-system") {
      const steps = result.steps as { k: number; x: number[]; xNext: number[]; diffNorm: number }[];
      const n = steps[0]?.x.length ?? 0;
      return (
        <IterationTable
          headers={["k", ...Array.from({ length: n }, (_, i) => `x${i + 1}`), "‖ΔX‖"]}
          rows={steps.map((s) => [s.k, ...s.xNext.map((v) => v), s.diffNorm])}
        />
      );
    }

    if (type === "jacobi" || type === "gauss-seidel" || type === "richardson") {
      const steps = result.steps as { k: number; xNext: number[]; diffNorm: number; residualNorm?: number }[];
      const n = steps[0]?.xNext.length ?? 0;
      const headers = type === "richardson"
        ? ["k", ...Array.from({ length: n }, (_, i) => `x${i + 1}`), "‖r‖", "‖ΔX‖"]
        : ["k", ...Array.from({ length: n }, (_, i) => `x${i + 1}`), "‖ΔX‖"];
      return (
        <IterationTable
          headers={headers}
          rows={steps.map((s) =>
            type === "richardson"
              ? [s.k, ...s.xNext, s.residualNorm ?? 0, s.diffNorm]
              : [s.k, ...s.xNext, s.diffNorm]
          )}
        />
      );
    }

    if (type === "lu-crout") {
      const steps = result.steps as { step: number; description: string; L?: number[][]; U?: number[][]; y?: number[]; x?: number[] }[];
      return (
        <div className="space-y-6">
          {steps.map((s, i) => (
            <div key={i} className="space-y-3 rounded-xl border border-border/60 bg-muted/20 p-4">
              <p className="font-medium text-sm text-foreground/90">Քայլ {s.step}: {s.description}</p>
              {s.L && <MatrixDisplay matrix={s.L} title="L մատրիցա" />}
              {s.U && <MatrixDisplay matrix={s.U} title="U մատրիցա" />}
              {s.y && <p className="text-sm font-mono text-primary/90">y = [{vectorToString(s.y)}]</p>}
              {s.x && <p className="text-sm font-mono text-primary/90">x = [{vectorToString(s.x)}]</p>}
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
          {type === "simple-iteration-system" ? (
            <>
              <MatrixInput label={t.solver.labels.matrixB} value={matrixB} onChange={setMatrixB} hint={t.solver.labels.matrixHint} />
              <VectorInput label={t.solver.labels.vectorC} value={vectorC} onChange={setVectorC} />
            </>
          ) : (
            <>
              <MatrixInput label={t.solver.labels.matrixA} value={matrixA} onChange={setMatrixA} />
              <VectorInput label={t.solver.labels.vectorB} value={vectorB} onChange={setVectorB} />
            </>
          )}
          {type !== "lu-crout" && (
            <VectorInput label={t.solver.labels.vectorX0} value={vectorX0} onChange={setVectorX0} />
          )}
          {type === "richardson" && (
            <div className="space-y-2 max-w-xs">
              <Label>{t.solver.labels.tau}</Label>
              <Input value={tau} onChange={(e) => setTau(e.target.value)} />
            </div>
          )}
          {type !== "lu-crout" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label>{t.solver.labels.epsilon}</Label><Input value={epsilon} onChange={(e) => setEpsilon(e.target.value)} /></div>
              <div className="space-y-2"><Label>{t.solver.labels.maxIterations}</Label><Input value={maxIterations} onChange={(e) => setMaxIterations(e.target.value)} /></div>
            </div>
          )}
        </div>
      </SolverInputCard>

      <SolverActions
        onSolve={handleSolve}
        onClear={() => { setMatrixA(""); setMatrixB(""); setVectorC(""); setVectorB(""); setVectorX0(""); setResult(null); }}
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
