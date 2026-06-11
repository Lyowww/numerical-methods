import { compileExpression } from "@/lib/math/parser";
import { ERRORS } from "@/lib/errors";
import type { SolverResult } from "./types";

export interface BisectionStep {
  n: number;
  a: number;
  b: number;
  x: number;
  fx: number;
  intervalLength: number;
  errorEstimate: number;
}

export interface BisectionInput {
  fExpr: string;
  a: number;
  b: number;
  epsilon: number;
  maxIterations: number;
}

export function solveBisection(input: BisectionInput): SolverResult<BisectionStep> {
  const { fExpr, a, b, epsilon, maxIterations } = input;

  if (epsilon <= 0) return { success: false, error: ERRORS.EPSILON_POSITIVE, steps: [], summary: "" };
  if (maxIterations <= 0) return { success: false, error: ERRORS.MAX_ITERATIONS, steps: [], summary: "" };
  if (a >= b) return { success: false, error: ERRORS.INVALID_INTERVAL, steps: [], summary: "" };

  let f: (x: number) => number;
  try {
    f = compileExpression(fExpr);
  } catch {
    return { success: false, error: ERRORS.INVALID_EXPRESSION, steps: [], summary: "" };
  }

  const fa = f(a);
  const fb = f(b);

  if (fa * fb >= 0) {
    return { success: false, error: ERRORS.BISECTION_SIGN, steps: [], summary: "" };
  }

  const steps: BisectionStep[] = [];
  let left = a;
  let right = b;
  let x = (left + right) / 2;

  for (let n = 0; n < maxIterations; n++) {
    x = (left + right) / 2;
    const fx = f(x);
    const intervalLength = right - left;
    const errorEstimate = intervalLength / 2;

    steps.push({ n, a: left, b: right, x, fx, intervalLength, errorEstimate });

    if (errorEstimate < epsilon || Math.abs(fx) < epsilon) break;

    if (fa * fx < 0) {
      right = x;
    } else {
      left = x;
    }
  }

  const last = steps[steps.length - 1];
  const initialLength = b - a;

  return {
    success: true,
    steps,
    finalAnswer: `r ≈ ${last.x}`,
    formulas: [
      "x_n = \\frac{a_n + b_n}{2}",
      "|r - x_n| \\leq \\frac{b - a}{2^{n+1}}",
    ],
    convergenceNotes:
      "Հատվածը կիսելու մեթոդը միշտ համակարգվում է, եթե f(a)·f(b) < 0 և f(x) անընդհատ է [a,b] հատվածում։ Սխալի գնահատումը՝ |r - xₙ| ≤ (b-a)/2ⁿ⁺¹։",
    summary: `Հատվածը կիսելու մեթոդով գտնվել է արմատի մոտարկում r ≈ ${last.x}։ ${steps.length} իտերացիայից հետո միջակայքի երկարությունը ${last.intervalLength.toExponential(4)} է, սխալի գնահատումը՝ ${last.errorEstimate.toExponential(4)}։ Սկզբնական հատվածի երկարությունը ${initialLength} էր։`,
  };
}
