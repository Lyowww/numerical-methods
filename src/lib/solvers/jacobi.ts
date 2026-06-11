import { hasZeroDiagonal, isDiagonallyDominant } from "@/lib/math/matrix";
import { ERRORS } from "@/lib/errors";
import type { SolverResult } from "./types";

export interface JacobiStep {
  k: number;
  x: number[];
  xNext: number[];
  diffNorm: number;
}

export interface JacobiInput {
  A: number[][];
  b: number[];
  x0: number[];
  epsilon: number;
  maxIterations: number;
}

export function solveJacobi(input: JacobiInput): SolverResult<JacobiStep> {
  const { A, b, x0, epsilon, maxIterations } = input;
  const n = A.length;

  if (epsilon <= 0) return { success: false, error: ERRORS.EPSILON_POSITIVE, steps: [], summary: "" };
  if (maxIterations <= 0) return { success: false, error: ERRORS.MAX_ITERATIONS, steps: [], summary: "" };
  if (A.some((row) => row.length !== n)) {
    return { success: false, error: ERRORS.MATRIX_DIMENSION, steps: [], summary: "" };
  }
  if (b.length !== n || x0.length !== n) {
    return { success: false, error: ERRORS.VECTOR_DIMENSION, steps: [], summary: "" };
  }
  if (hasZeroDiagonal(A)) {
    return { success: false, error: ERRORS.ZERO_DIAGONAL, steps: [], summary: "" };
  }

  const warnings = [];
  const dominant = isDiagonallyDominant(A);
  if (!dominant) {
    warnings.push({
      message: "Մատրիցան դիագոնալ գերակշռված չէ։ Զուգամիտությունը երաշխավորված չէ։",
    });
  }

  const steps: JacobiStep[] = [];
  let x = [...x0];

  for (let k = 0; k < maxIterations; k++) {
    const xNext = Array(n).fill(0);
    for (let i = 0; i < n; i++) {
      let sum = 0;
      for (let j = 0; j < n; j++) {
        if (j !== i) sum += A[i][j] * x[j];
      }
      xNext[i] = (b[i] - sum) / A[i][i];
    }

    const diffNorm = Math.sqrt(xNext.reduce((s, xi, i) => s + (xi - x[i]) ** 2, 0));
    steps.push({ k, x: [...x], xNext: [...xNext], diffNorm });

    if (diffNorm < epsilon) break;
    x = xNext;
  }

  const last = steps[steps.length - 1];
  if (last.diffNorm >= epsilon) {
    warnings.push({ message: ERRORS.CONVERGENCE_FAILED });
  }

  const formulas = Array.from(
    { length: n },
    (_, i) =>
      `x_{${i + 1}}^{(k+1)} = \\frac{1}{a_{${i + 1}${i + 1}}} \\left(b_{${i + 1}} - \\sum_{j \\neq ${i + 1}} a_{${i + 1}j} x_j^{(k)}\\right)`
  );

  return {
    success: true,
    warnings: warnings.length > 0 ? warnings : undefined,
    steps,
    finalAnswer: `X ≈ [${last.xNext.map((v) => v.toFixed(8)).join(", ")}]`,
    formulas,
    convergenceNotes: dominant
      ? "Մատրիցան դիագոնալ գերակշռված է, մեթոդը համակարգվում է։"
      : "Դիագոնալ գերակշռում չկա, զուգամիտությունը երաշխավորված չէ։",
    summary: `Ժակոբիի մեթոդով ${steps.length} իտերացիայից հետո X ≈ [${last.xNext.map((v) => v.toFixed(8)).join(", ")}]։`,
  };
}
