import { copyMatrix } from "@/lib/utils";
import { solveLowerTriangular, solveUpperTriangular } from "@/lib/math/matrix";
import { ERRORS } from "@/lib/errors";
import type { SolverResult, SolverWarning } from "./types";

export interface LuCroutStep {
  step: number;
  description: string;
  L?: number[][];
  U?: number[][];
  y?: number[];
  x?: number[];
}

export interface LuCroutInput {
  A: number[][];
  b: number[];
}

export function solveLuCrout(input: LuCroutInput): SolverResult<LuCroutStep> {
  const { A, b } = input;
  const n = A.length;

  if (A.some((row) => row.length !== n)) {
    return { success: false, error: ERRORS.MATRIX_DIMENSION, steps: [], summary: "" };
  }
  if (b.length !== n) {
    return { success: false, error: ERRORS.VECTOR_DIMENSION, steps: [], summary: "" };
  }

  const L: number[][] = Array.from({ length: n }, () => Array(n).fill(0));
  const U: number[][] = Array.from({ length: n }, () => Array(n).fill(0));
  const steps: LuCroutStep[] = [];
  const warnings: SolverWarning[] = [];

  for (let i = 0; i < n; i++) U[i][i] = 1;

  for (let j = 0; j < n; j++) {
    for (let i = j; i < n; i++) {
      let sum = 0;
      for (let k = 0; k < j; k++) sum += L[i][k] * U[k][j];
      L[i][j] = A[i][j] - sum;
    }

    if (Math.abs(L[j][j]) < 1e-14) {
      return {
        success: false,
        error: ERRORS.LU_ZERO_PIVOT,
        steps,
        summary: `Զրոյական էլեմենտ L[${j + 1}][${j + 1}]-ում։ Անհրաժեշտ է տողերի փոխանակում։`,
      };
    }

    for (let i = j + 1; i < n; i++) {
      let sum = 0;
      for (let k = 0; k < j; k++) sum += L[i][k] * U[k][j];
      U[j][i] = (A[j][i] - sum) / L[j][j];
    }

    steps.push({
      step: j + 1,
      description: `j = ${j + 1} սյունակի հաշվարկ`,
      L: copyMatrix(L),
      U: copyMatrix(U),
    });
  }

  let y: number[];
  let x: number[];

  try {
    y = solveLowerTriangular(L, b);
    steps.push({
      step: n + 1,
      description: "Ly = b համակարգի լուծում",
      L: copyMatrix(L),
      y: [...y],
    });

    x = solveUpperTriangular(U, y);
    steps.push({
      step: n + 2,
      description: "Ux = y համակարգի լուծում",
      U: copyMatrix(U),
      y: [...y],
      x: [...x],
    });
  } catch {
    return { success: false, error: ERRORS.DIVISION_BY_ZERO, steps, summary: "" };
  }

  return {
    success: true,
    warnings: warnings.length > 0 ? warnings : undefined,
    steps,
    finalAnswer: `X = [${x.map((v) => v.toFixed(8)).join(", ")}]`,
    formulas: ["A = LU", "Ly = b", "Ux = y"],
    convergenceNotes:
      "Կրաուտի ալգորիթմով U մատրիցայի դիագոնալը 1 է։ LU ալգորիթմը ճշգրիտ մեթոդ է, զուգամիտության պայման չի պահանջում։",
    summary: `A = LU բաժանումից հետո X = [${x.map((v) => v.toFixed(8)).join(", ")}]։`,
  };
}
