import {
  estimateEigenvalueBounds,
  isSymmetric,
  multiplyMatrixVector,
} from "@/lib/math/matrix";
import { ERRORS } from "@/lib/errors";
import type { SolverResult } from "./types";

export interface RichardsonStep {
  k: number;
  x: number[];
  xNext: number[];
  residual: number[];
  residualNorm: number;
  diffNorm: number;
}

export interface RichardsonInput {
  A: number[][];
  b: number[];
  x0: number[];
  tau: number;
  epsilon: number;
  maxIterations: number;
}

export function solveRichardson(
  input: RichardsonInput
): SolverResult<RichardsonStep> {
  const { A, b, x0, tau, epsilon, maxIterations } = input;
  const n = A.length;

  if (epsilon <= 0) return { success: false, error: ERRORS.EPSILON_POSITIVE, steps: [], summary: "" };
  if (maxIterations <= 0) return { success: false, error: ERRORS.MAX_ITERATIONS, steps: [], summary: "" };
  if (tau <= 0) return { success: false, error: ERRORS.TAU_POSITIVE, steps: [], summary: "" };
  if (A.some((row) => row.length !== n)) {
    return { success: false, error: ERRORS.MATRIX_DIMENSION, steps: [], summary: "" };
  }
  if (b.length !== n || x0.length !== n) {
    return { success: false, error: ERRORS.VECTOR_DIMENSION, steps: [], summary: "" };
  }

  const warnings = [];
  const symmetric = isSymmetric(A);
  let convergenceInfo = "";

  if (symmetric) {
    const { lambdaMin, lambdaMax } = estimateEigenvalueBounds(A);
    const tauOpt = 2 / (lambdaMin + lambdaMax);
    const q = (lambdaMax - lambdaMin) / (lambdaMax + lambdaMin);
    convergenceInfo = `Սիմետրիկ դրական սահմանափակ մատրիցայի դեպքում՝ 0 < τ < 2/λ_max, օպտիմալ τ₀ = 2/(λ_min + λ_max) ≈ ${tauOpt.toFixed(6)}, q ≈ ${q.toFixed(6)}։`;
    if (tau >= 2 / lambdaMax) {
      warnings.push({
        message: `τ = ${tau} ≥ 2/λ_max ≈ ${(2 / lambdaMax).toFixed(6)}։ Զուգամիտության պայմանը կարող է չբավարարվել։`,
      });
    }
  } else {
    warnings.push({
      message: "Մատրիցան սիմետրիկ չէ, օպտիմալ τ գնահատումը հասանելի չէ։",
    });
  }

  const steps: RichardsonStep[] = [];
  let x = [...x0];

  for (let k = 0; k < maxIterations; k++) {
    const Ax = multiplyMatrixVector(A, x);
    const residual = b.map((bi, i) => bi - Ax[i]);
    const xNext = x.map((xi, i) => xi + tau * residual[i]);
    const residualNorm = Math.sqrt(residual.reduce((s, r) => s + r * r, 0));
    const diffNorm = Math.sqrt(xNext.reduce((s, xi, i) => s + (xi - x[i]) ** 2, 0));

    steps.push({ k, x: [...x], xNext: [...xNext], residual: [...residual], residualNorm, diffNorm });

    if (diffNorm < epsilon || residualNorm < epsilon) break;
    x = xNext;
  }

  const last = steps[steps.length - 1];
  if (last.diffNorm >= epsilon && last.residualNorm >= epsilon) {
    warnings.push({ message: ERRORS.CONVERGENCE_FAILED });
  }

  return {
    success: true,
    warnings: warnings.length > 0 ? warnings : undefined,
    steps,
    finalAnswer: `X ≈ [${last.xNext.map((v) => v.toFixed(8)).join(", ")}]`,
    formulas: [
      "X^{(k+1)} = X^{(k)} + \\tau (b - A X^{(k)})",
      "r^{(k)} = b - A X^{(k)}",
    ],
    convergenceNotes: convergenceInfo,
    summary: `Ռիչարդսոնի մեթոդով ${steps.length} իտերացիայից հետո X ≈ [${last.xNext.map((v) => v.toFixed(8)).join(", ")}], մնացորդի նորմը ${last.residualNorm.toExponential(4)}։`,
  };
}
