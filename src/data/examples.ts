export interface SolverExample {
  label: string;
  values: Record<string, string | number>;
}

export const solverExamples: Record<string, SolverExample> = {
  bisection: {
    label: "f(x) = x³ - x - 2, [1, 2]",
    values: { fExpr: "x^3 - x - 2", a: "1", b: "2", epsilon: "0.0001", maxIterations: "50" },
  },
  "simple-iteration": {
    label: "x = cos(x), x₀ = 0.5",
    values: { gExpr: "cos(x)", x0: "0.5", epsilon: "0.0001", maxIterations: "50", q: "0.5" },
  },
  newton: {
    label: "x² - 2 = 0, x₀ = 1.5",
    values: { fExpr: "x^2 - 2", fpExpr: "2*x", x0: "1.5", epsilon: "0.0001", maxIterations: "20" },
  },
  secant: {
    label: "x² - 2 = 0, x₀ = 1, x₁ = 2",
    values: { fExpr: "x^2 - 2", x0: "1", x1: "2", epsilon: "0.0001", maxIterations: "20" },
  },
  "simple-iteration-system": {
    label: "3×3 համակարգ",
    values: {
      B: "0 0.2 0.1\n0.2 0 0.3\n0.1 0.3 0",
      C: "1\n2\n3",
      x0: "0\n0\n0",
      epsilon: "0.0001",
      maxIterations: "50",
    },
  },
  jacobi: {
    label: "3×3 դիագոնալ գերակշռված",
    values: {
      A: "10 -1 2\n-1 11 -1\n2 -1 10",
      b: "6\n25\n-11",
      x0: "0\n0\n0",
      epsilon: "0.0001",
      maxIterations: "50",
    },
  },
  "gauss-seidel": {
    label: "3×3 համակարգ",
    values: {
      A: "10 -1 2\n-1 11 -1\n2 -1 10",
      b: "6\n25\n-11",
      x0: "0\n0\n0",
      epsilon: "0.0001",
      maxIterations: "50",
    },
  },
  richardson: {
    label: "Սիմետրիկ 2×2",
    values: {
      A: "4 1\n1 3",
      b: "1\n2",
      x0: "0\n0",
      tau: "0.2",
      epsilon: "0.0001",
      maxIterations: "50",
    },
  },
  "lu-crout": {
    label: "3×3 մատրիցա",
    values: {
      A: "2 1 1\n4 3 3\n8 7 9",
      b: "1\n2\n3",
    },
  },
  "power-method": {
    label: "3×3 մատրիցա",
    values: {
      A: "2 1 0\n1 3 1\n0 1 4",
      x0: "1\n1\n1",
      epsilon: "0.0001",
      maxIterations: "50",
    },
  },
  "inverse-power": {
    label: "3×3 մատրիցա",
    values: {
      A: "4 1 0\n1 3 1\n0 1 2",
      x0: "1\n0\n0",
      epsilon: "0.0001",
      maxIterations: "50",
    },
  },
  "jacobi-rotation": {
    label: "Սիմետրիկ 3×3",
    values: {
      A: "4 1 0\n1 3 1\n0 1 2",
      epsilon: "0.0001",
      maxIterations: "50",
    },
  },
};
