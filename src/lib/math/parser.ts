import { create, all } from "mathjs";

const math = create(all, {});

export type CompiledFn = (x: number) => number;

export function compileExpression(expr: string, variable = "x"): CompiledFn {
  const node = math.parse(expr);
  const code = node.compile();
  return (x: number) => {
    const result = code.evaluate({ [variable]: x });
    if (typeof result !== "number" || !Number.isFinite(result)) {
      throw new Error("INVALID_EXPRESSION");
    }
    return result;
  };
}

export function compileDerivative(
  expr: string,
  variable = "x"
): CompiledFn {
  const node = math.parse(expr);
  const derivative = math.derivative(node, variable);
  const code = derivative.compile();
  return (x: number) => {
    const result = code.evaluate({ [variable]: x });
    if (typeof result !== "number" || !Number.isFinite(result)) {
      throw new Error("INVALID_DERIVATIVE");
    }
    return result;
  };
}

export function numericalDerivative(f: CompiledFn, x: number, h = 1e-8): number {
  return (f(x + h) - f(x - h)) / (2 * h);
}

export function parseMatrix(input: string): number[][] {
  const rows = input
    .trim()
    .split("\n")
    .map((row) => row.trim())
    .filter((row) => row.length > 0);

  if (rows.length === 0) throw new Error("PARSE_MATRIX");

  const matrix = rows.map((row) => {
    const parts = row.split(/[\s,;]+/).filter((p) => p.length > 0);
    return parts.map((p) => {
      const num = Number(p);
      if (!Number.isFinite(num)) throw new Error("PARSE_MATRIX");
      return num;
    });
  });

  const cols = matrix[0].length;
  if (!matrix.every((row) => row.length === cols)) {
    throw new Error("MATRIX_DIMENSION");
  }

  return matrix;
}

export function parseVector(input: string): number[] {
  const parts = input
    .trim()
    .split(/[\s,;]+/)
    .filter((p) => p.length > 0);

  if (parts.length === 0) throw new Error("PARSE_VECTOR");

  return parts.map((p) => {
    const num = Number(p);
    if (!Number.isFinite(num)) throw new Error("PARSE_VECTOR");
    return num;
  });
}

export function isSquareMatrix(m: number[][]): boolean {
  return m.length > 0 && m.every((row) => row.length === m.length);
}

export { math };
