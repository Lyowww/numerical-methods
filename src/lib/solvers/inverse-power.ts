import { solveLinearSystemGaussian } from "@/lib/math/matrix";
import { vectorNorm } from "@/lib/utils";
import { ERRORS } from "@/lib/errors";
import type { SolverResult } from "./types";

export interface InversePowerStep {
  k: number;
  x: number[];
  xNext: number[];
  xNormalized: number[];
  muEstimate: number;
  lambdaEstimate: number;
  error: number;
}

export interface InversePowerInput {
  A: number[][];
  x0: number[];
  epsilon: number;
  maxIterations: number;
}

export function solveInversePower(
  input: InversePowerInput
): SolverResult<InversePowerStep> {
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
  const steps: InversePowerStep[] = [];

  const norm0 = vectorNorm(x0);
  if (norm0 < 1e-15) {
    return { success: false, error: ERRORS.PARSE_VECTOR, steps: [], summary: "Սկզբնական վեկտորը զրոյական է։" };
  }

  let x = x0.map((v) => v / norm0);
  let prevMu = 0;

  for (let k = 0; k < maxIterations; k++) {
    let xNext: number[];
    try {
      xNext = solveLinearSystemGaussian(A, x);
    } catch {
      return { success: false, error: ERRORS.DIVISION_BY_ZERO, steps, summary: "A X = b համակարգը անլուծելի է։" };
    }

    const norm = vectorNorm(xNext);
    if (norm < 1e-15) {
      return { success: false, error: ERRORS.DIVISION_BY_ZERO, steps, summary: "" };
    }

    const xNormalized = xNext.map((v) => v / norm);
    const muEstimate = x.reduce((sum, xi, i) => sum + xi * xNext[i], 0) / vectorNorm(x) ** 2;
    const lambdaEstimate = 1 / muEstimate;
    const error = Math.abs(muEstimate - prevMu);

    steps.push({
      k,
      x: [...x],
      xNext: [...xNext],
      xNormalized: [...xNormalized],
      muEstimate,
      lambdaEstimate,
      error,
    });

    if (k > 0 && error < epsilon) {
      x = xNormalized;
      break;
    }

    prevMu = muEstimate;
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
    finalAnswer: `λ_min ≈ ${last.lambdaEstimate.toFixed(8)}`,
    formulas: [
      "A X^{(k+1)} = X^{(k)}",
      "\\mu \\approx \\frac{X^{(k)T} X^{(k+1)}}{X^{(k)T} X^{(k)}}",
      "\\lambda_{min} = \\frac{1}{\\mu}",
    ],
    convergenceNotes:
      "Հակադարձ աստիճանային մեթոդը գտնում է A⁻¹-ի ամենամեծ սեփական արժեքը, որը համապատասխանում է A-ի ամենափոքր (մոդուլով) սեփական արժեքին։",
    summary: `Հակադարձ աստիճանային մեթոդով λ_min ≈ ${last.lambdaEstimate.toFixed(8)} (${steps.length} իտերացիա)։`,
  };
}
