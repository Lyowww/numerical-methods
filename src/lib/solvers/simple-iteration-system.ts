import { matrixInfinityNorm } from "@/lib/math/matrix";
import { multiplyMatrixVector } from "@/lib/math/matrix";
import { spectralRadiusEstimate } from "@/lib/math/matrix";
import { ERRORS } from "@/lib/errors";
import type { SolverResult } from "./types";

export interface SystemIterationStep {
  k: number;
  x: number[];
  xNext: number[];
  diffNorm: number;
}

export interface SystemIterationInput {
  B: number[][];
  C: number[];
  x0: number[];
  epsilon: number;
  maxIterations: number;
}

export function solveSimpleIterationSystem(
  input: SystemIterationInput
): SolverResult<SystemIterationStep> {
  const { B, C, x0, epsilon, maxIterations } = input;
  const n = B.length;

  if (epsilon <= 0) return { success: false, error: ERRORS.EPSILON_POSITIVE, steps: [], summary: "" };
  if (maxIterations <= 0) return { success: false, error: ERRORS.MAX_ITERATIONS, steps: [], summary: "" };
  if (B.some((row) => row.length !== n)) {
    return { success: false, error: ERRORS.MATRIX_DIMENSION, steps: [], summary: "" };
  }
  if (C.length !== n || x0.length !== n) {
    return { success: false, error: ERRORS.VECTOR_DIMENSION, steps: [], summary: "" };
  }

  const warnings = [];
  const normB = matrixInfinityNorm(B);
  const rho = spectralRadiusEstimate(B);

  if (normB >= 1) {
    warnings.push({
      message: `||B||∞ = ${normB.toFixed(4)} ≥ 1։ Բավարար զուգամիտության պայմանը կարող է չբավարարվել։`,
    });
  }
  if (rho >= 1) {
    warnings.push({
      message: `ρ(B) ≈ ${rho.toFixed(4)} ≥ 1։ Զուգամիտության անհրաժեշտ պայմանը չի բավարարվում։`,
    });
  }

  const steps: SystemIterationStep[] = [];
  let x = [...x0];

  for (let k = 0; k < maxIterations; k++) {
    const Bx = multiplyMatrixVector(B, x);
    const xNext = Bx.map((val, i) => val + C[i]);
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
    formulas: ["X^{(k+1)} = B X^{(k)} + C"],
    convergenceNotes: `Զուգամիտության անհրաժեշտ պայման՝ ρ(B) < 1։ Բավարար պայման՝ ||B|| < 1։ ||B||∞ = ${normB.toFixed(6)}, ρ(B) ≈ ${rho.toFixed(6)}։`,
    summary: `Համակարգի պարզ իտերացիայի մեթոդով ${steps.length} իտերացիայից հետո X ≈ [${last.xNext.map((v) => v.toFixed(8)).join(", ")}]։`,
  };
}
