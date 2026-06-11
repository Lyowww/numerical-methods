import { hasZeroDiagonal, isDiagonallyDominant } from "@/lib/math/matrix";
import { ERRORS } from "@/lib/errors";
import type { SolverResult } from "./types";

export interface GaussSeidelStep {
  k: number;
  x: number[];
  xNext: number[];
  diffNorm: number;
}

export interface GaussSeidelInput {
  A: number[][];
  b: number[];
  x0: number[];
  epsilon: number;
  maxIterations: number;
}

export function solveGaussSeidel(
  input: GaussSeidelInput
): SolverResult<GaussSeidelStep> {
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

  const steps: GaussSeidelStep[] = [];
  let x = [...x0];

  for (let k = 0; k < maxIterations; k++) {
    const xNext = [...x];
    for (let i = 0; i < n; i++) {
      let sum = 0;
      for (let j = 0; j < n; j++) {
        if (j !== i) sum += A[i][j] * xNext[j];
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

  return {
    success: true,
    warnings: warnings.length > 0 ? warnings : undefined,
    steps,
    finalAnswer: `X ≈ [${last.xNext.map((v) => v.toFixed(8)).join(", ")}]`,
    formulas: [
      "x_i^{(k+1)} = \\frac{1}{a_{ii}} \\left(b_i - \\sum_{j<i} a_{ij} x_j^{(k+1)} - \\sum_{j>i} a_{ij} x_j^{(k)}\\right)",
    ],
    convergenceNotes:
      "Գաուս-Զեյդելի մեթոդը օգտագործում է նոր հաշվարկված արժեքները անմիջապես։ Սովորաբար ավելի արագ է, քան Ժակոբիի մեթոդը։ " +
      (dominant ? "Դիագոնալ գերակշռումը բավարարված է։" : "Դիագոնալ գերակշռում չկա։"),
    summary: `Գաուս-Զեյդելի մեթոդով ${steps.length} իտերացիայից հետո X ≈ [${last.xNext.map((v) => v.toFixed(8)).join(", ")}]։`,
  };
}
