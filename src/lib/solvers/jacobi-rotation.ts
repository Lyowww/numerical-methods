import { isSymmetric } from "@/lib/math/matrix";
import { copyMatrix } from "@/lib/utils";
import { ERRORS } from "@/lib/errors";
import type { SolverResult } from "./types";

export interface JacobiRotationStep {
  k: number;
  i: number;
  j: number;
  phi: number;
  maxOffDiagonal: number;
  A: number[][];
  eigenvalues: number[];
}

export interface JacobiRotationInput {
  A: number[][];
  epsilon: number;
  maxIterations: number;
}

function findMaxOffDiagonal(A: number[][]): { i: number; j: number; value: number } {
  const n = A.length;
  let maxVal = 0;
  let pi = 0;
  let pj = 1;

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const val = Math.abs(A[i][j]);
      if (val > maxVal) {
        maxVal = val;
        pi = i;
        pj = j;
      }
    }
  }

  return { i: pi, j: pj, value: maxVal };
}

export function solveJacobiRotation(
  input: JacobiRotationInput
): SolverResult<JacobiRotationStep> {
  const { A: inputA, epsilon, maxIterations } = input;
  const n = inputA.length;

  if (epsilon <= 0) return { success: false, error: ERRORS.EPSILON_POSITIVE, steps: [], summary: "" };
  if (maxIterations <= 0) return { success: false, error: ERRORS.MAX_ITERATIONS, steps: [], summary: "" };
  if (inputA.some((row) => row.length !== n)) {
    return { success: false, error: ERRORS.MATRIX_DIMENSION, steps: [], summary: "" };
  }
  if (!isSymmetric(inputA)) {
    return { success: false, error: ERRORS.NOT_SYMMETRIC, steps: [], summary: "" };
  }

  const A = copyMatrix(inputA);
  const steps: JacobiRotationStep[] = [];
  const warnings = [];

  for (let k = 0; k < maxIterations; k++) {
    const { i, j, value: maxOffDiagonal } = findMaxOffDiagonal(A);

    if (maxOffDiagonal < epsilon) {
      steps.push({
        k,
        i,
        j,
        phi: 0,
        maxOffDiagonal,
        A: copyMatrix(A),
        eigenvalues: A.map((row, idx) => row[idx]),
      });
      break;
    }

    const diff = A[i][i] - A[j][j];
    let phi: number;
    if (Math.abs(diff) < 1e-15) {
      phi = Math.PI / 4;
    } else {
      phi = 0.5 * Math.atan2(2 * A[i][j], diff);
    }

    const c = Math.cos(phi);
    const s = Math.sin(phi);

    const newA = copyMatrix(A);
    for (let p = 0; p < n; p++) {
      for (let q = 0; q < n; q++) {
        if (p === i || p === j || q === i || q === j) continue;
        const api = A[p][i];
        const apj = A[p][j];
        newA[p][i] = c * api - s * apj;
        newA[i][p] = newA[p][i];
        newA[p][j] = s * api + c * apj;
        newA[j][p] = newA[p][j];
      }
    }

    const aii = A[i][i];
    const ajj = A[j][j];
    const aij = A[i][j];

    newA[i][i] = c * c * aii - 2 * s * c * aij + s * s * ajj;
    newA[j][j] = s * s * aii + 2 * s * c * aij + c * c * ajj;
    newA[i][j] = 0;
    newA[j][i] = 0;

    for (let p = 0; p < n; p++) {
      if (p !== i && p !== j) {
        newA[i][p] = c * A[i][p] - s * A[j][p];
        newA[p][i] = newA[i][p];
        newA[j][p] = s * A[i][p] + c * A[j][p];
        newA[p][j] = newA[j][p];
      }
    }

    for (let p = 0; p < n; p++) {
      A[p] = [...newA[p]];
    }

    steps.push({
      k,
      i,
      j,
      phi,
      maxOffDiagonal,
      A: copyMatrix(A),
      eigenvalues: A.map((row, idx) => row[idx]),
    });
  }

  const last = steps[steps.length - 1];
  if (last.maxOffDiagonal >= epsilon) {
    warnings.push({ message: ERRORS.CONVERGENCE_FAILED });
  }

  const eigenvalues = last.eigenvalues;

  return {
    success: true,
    warnings: warnings.length > 0 ? warnings : undefined,
    steps,
    finalAnswer: `λ ≈ [${eigenvalues.map((v) => v.toFixed(8)).join(", ")}]`,
    formulas: [
      "\\tan(2\\varphi) = \\frac{2 a_{ij}}{a_{ii} - a_{jj}}",
      "A^{(k+1)} = H^T A^{(k)} H",
    ],
    convergenceNotes:
      "Պտտման մեթոդը կիրառելի է միայն սիմետրիկ մատրիցաների համար։ Դիագոնալի արժեքները մոտարկում են սեփական արժեքները։",
    summary: `Պտտման մեթոդով սեփական արժեքները՝ λ ≈ [${eigenvalues.map((v) => v.toFixed(8)).join(", ")}] (${steps.length} պտույտ)։`,
  };
}
