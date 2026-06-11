import { multiplyMatrixVector } from "@/lib/math/matrix";
import { vectorNorm } from "@/lib/utils";
import { ERRORS } from "@/lib/errors";
import type { SolverResult } from "./types";

export interface PowerMethodStep {
  k: number;
  x: number[];
  xNormalized: number[];
  lambdaEstimate: number;
  error: number;
}

export interface PowerMethodInput {
  A: number[][];
  x0: number[];
  epsilon: number;
  maxIterations: number;
}

export function solvePowerMethod(
  input: PowerMethodInput
): SolverResult<PowerMethodStep> {
  const { A, x0, epsilon, maxIterations } = input;
  const n = A.length;

  if (epsilon <= 0) return { success: false, error: ERRORS.EPSILON_POSITIVE, steps: [], summary: "" };
  if (maxIterations <= 0) return { success: false, error: ERRORS.MAX_ITERATIONS, steps: [], summary: "" };
  if (A.some((row) => row.length !== n)) {
    return { success: false, error: ERRORS.MATRIX_DIMENSION, steps: [], summary: "" };
  }
  if (x0.length !== n) {
    return { success: false, error: ERRORS.VECTOR_DIMENSION, steps: [], summary: "" };
  }

  const warnings = [];
  const steps: PowerMethodStep[] = [];

  const norm0 = vectorNorm(x0);
  if (norm0 < 1e-15) {
    return { success: false, error: ERRORS.PARSE_VECTOR, steps: [], summary: "Սկզբնական վեկտորը զրոյական է։" };
  }

  let x = x0.map((v) => v / norm0);
  let prevLambda = 0;

  for (let k = 0; k < maxIterations; k++) {
    const Ax = multiplyMatrixVector(A, x);
    const norm = vectorNorm(Ax);
    if (norm < 1e-15) {
      return { success: false, error: ERRORS.DIVISION_BY_ZERO, steps, summary: "" };
    }

    const xNormalized = Ax.map((v) => v / norm);
    const lambdaEstimate = x.reduce((sum, xi, i) => sum + xi * Ax[i], 0) / vectorNorm(x) ** 2;
    const error = Math.abs(lambdaEstimate - prevLambda);

    steps.push({ k, x: [...x], xNormalized: [...xNormalized], lambdaEstimate, error });

    if (k > 0 && error < epsilon) {
      x = xNormalized;
      break;
    }

    prevLambda = lambdaEstimate;
    x = xNormalized;
  }

  const last = steps[steps.length - 1];
  if (steps.length > 1 && last.error >= epsilon) {
    warnings.push({ message: ERRORS.CONVERGENCE_FAILED });
  }

  return {
    success: true,
    warnings: warnings.length > 0 ? warnings : undefined,
    steps,
    finalAnswer: `λ₁ ≈ ${last.lambdaEstimate.toFixed(8)}`,
    formulas: ["X^{(k+1)} = A X^{(k)}", "\\lambda_1 \\approx \\frac{X^{(k)T} A X^{(k)}}{X^{(k)T} X^{(k)}}"],
    convergenceNotes:
      "Աստիճանային մեթոդի զուգամիտության պայման՝ |λ₁| > |λ₂| ≥ ... ≥ |λₙ| և սկզբնական վեկտորը չի ուղղահայաց λ₁-ի սեփական ենթատարածությանը։",
    summary: `Աստիճանային մեթոդով ամենամեծ (մոդուլով) սեփական արժեքը λ₁ ≈ ${last.lambdaEstimate.toFixed(8)}։`,
  };
}
