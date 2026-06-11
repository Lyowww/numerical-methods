import { copyMatrix, matrixInfinityNorm, vectorNorm } from "@/lib/utils";

export function multiplyMatrixVector(A: number[][], x: number[]): number[] {
  return A.map((row) => row.reduce((sum, aij, j) => sum + aij * x[j], 0));
}

export function multiplyMatrices(A: number[][], B: number[][]): number[][] {
  const n = A.length;
  const m = B[0].length;
  const p = B.length;
  const result: number[][] = Array.from({ length: n }, () => Array(m).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      for (let k = 0; k < p; k++) {
        result[i][j] += A[i][k] * B[k][j];
      }
    }
  }
  return result;
}

export function transposeMatrix(A: number[][]): number[][] {
  const rows = A.length;
  const cols = A[0].length;
  const result: number[][] = Array.from({ length: cols }, () => Array(rows).fill(0));
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      result[j][i] = A[i][j];
    }
  }
  return result;
}

export function isSymmetric(A: number[][], tol = 1e-10): boolean {
  const n = A.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (Math.abs(A[i][j] - A[j][i]) > tol) return false;
    }
  }
  return true;
}

export function isDiagonallyDominant(A: number[][]): boolean {
  const n = A.length;
  for (let i = 0; i < n; i++) {
    let offDiag = 0;
    for (let j = 0; j < n; j++) {
      if (j !== i) offDiag += Math.abs(A[i][j]);
    }
    if (Math.abs(A[i][i]) <= offDiag) return false;
  }
  return true;
}

export function hasZeroDiagonal(A: number[][]): boolean {
  return A.some((row, i) => Math.abs(row[i]) < 1e-15);
}

export function spectralRadiusEstimate(B: number[][]): number {
  const n = B.length;
  let v = Array.from({ length: n }, () => 1 / Math.sqrt(n));
  for (let iter = 0; iter < 100; iter++) {
    const w = multiplyMatrixVector(B, v);
    const norm = vectorNorm(w);
    if (norm < 1e-15) return 0;
    v = w.map((x) => x / norm);
  }
  const Bv = multiplyMatrixVector(B, v);
  const lambda = v.reduce((sum, vi, i) => sum + vi * Bv[i], 0);
  return Math.abs(lambda);
}

export function estimateEigenvalueBounds(A: number[][]): {
  lambdaMin: number;
  lambdaMax: number;
} {
  const n = A.length;
  const GershgorinMin = Math.min(
    ...A.map((row, i) => row[i] - row.reduce((s, aij, j) => (j !== i ? s + Math.abs(aij) : s), 0))
  );
  const GershgorinMax = Math.max(
    ...A.map((row, i) => row[i] + row.reduce((s, aij, j) => (j !== i ? s + Math.abs(aij) : s), 0))
  );

  let v = Array.from({ length: n }, () => Math.random());
  const norm0 = vectorNorm(v);
  v = v.map((x) => x / norm0);

  for (let iter = 0; iter < 200; iter++) {
    const w = multiplyMatrixVector(A, v);
    const norm = vectorNorm(w);
    if (norm < 1e-15) break;
    v = w.map((x) => x / norm);
  }
  const Av = multiplyMatrixVector(A, v);
  const rayleigh = v.reduce((sum, vi, i) => sum + vi * Av[i], 0);

  return {
    lambdaMin: Math.min(GershgorinMin, rayleigh * 0.5),
    lambdaMax: Math.max(GershgorinMax, rayleigh * 2, Math.abs(rayleigh) + 1),
  };
}

export function solveLowerTriangular(L: number[][], b: number[]): number[] {
  const n = L.length;
  const y = Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    if (Math.abs(L[i][i]) < 1e-15) {
      throw new Error("DIVISION_BY_ZERO");
    }
    let sum = 0;
    for (let j = 0; j < i; j++) sum += L[i][j] * y[j];
    y[i] = (b[i] - sum) / L[i][i];
  }
  return y;
}

export function solveUpperTriangular(U: number[][], b: number[]): number[] {
  const n = U.length;
  const x = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    if (Math.abs(U[i][i]) < 1e-15) {
      throw new Error("DIVISION_BY_ZERO");
    }
    let sum = 0;
    for (let j = i + 1; j < n; j++) sum += U[i][j] * x[j];
    x[i] = (b[i] - sum) / U[i][i];
  }
  return x;
}

export function solveLinearSystemGaussian(A: number[][], b: number[]): number[] {
  const n = A.length;
  const M = copyMatrix(A);
  const rhs = [...b];

  for (let k = 0; k < n; k++) {
    let maxRow = k;
    for (let i = k + 1; i < n; i++) {
      if (Math.abs(M[i][k]) > Math.abs(M[maxRow][k])) maxRow = i;
    }
    [M[k], M[maxRow]] = [M[maxRow], M[k]];
    [rhs[k], rhs[maxRow]] = [rhs[maxRow], rhs[k]];

    if (Math.abs(M[k][k]) < 1e-15) {
      throw new Error("DIVISION_BY_ZERO");
    }

    for (let i = k + 1; i < n; i++) {
      const factor = M[i][k] / M[k][k];
      for (let j = k; j < n; j++) {
        M[i][j] -= factor * M[k][j];
      }
      rhs[i] -= factor * rhs[k];
    }
  }

  const x = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = 0;
    for (let j = i + 1; j < n; j++) sum += M[i][j] * x[j];
    x[i] = (rhs[i] - sum) / M[i][i];
  }
  return x;
}

export { matrixInfinityNorm };
