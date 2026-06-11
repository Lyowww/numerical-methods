import { compileExpression } from "@/lib/math/parser";
import { ERRORS } from "@/lib/errors";
import type { SolverResult } from "./types";

export interface SecantStep {
  n: number;
  xPrev: number;
  x: number;
  fxPrev: number;
  fx: number;
  xNext: number;
  error: number;
}

export interface SecantInput {
  fExpr: string;
  x0: number;
  x1: number;
  epsilon: number;
  maxIterations: number;
}

export function solveSecant(input: SecantInput): SolverResult<SecantStep> {
  const { fExpr, x0, x1, epsilon, maxIterations } = input;

  if (epsilon <= 0) return { success: false, error: ERRORS.EPSILON_POSITIVE, steps: [], summary: "" };
  if (maxIterations <= 0) return { success: false, error: ERRORS.MAX_ITERATIONS, steps: [], summary: "" };

  let f: (x: number) => number;
  try {
    f = compileExpression(fExpr);
  } catch {
    return { success: false, error: ERRORS.INVALID_EXPRESSION, steps: [], summary: "" };
  }

  const steps: SecantStep[] = [];
  const warnings = [];
  let xPrev = x0;
  let x = x1;

  for (let n = 0; n < maxIterations; n++) {
    const fxPrev = f(xPrev);
    const fx = f(x);
    const denom = fx - fxPrev;

    if (Math.abs(denom) < 1e-14) {
      return {
        success: false,
        error: ERRORS.SECANT_EQUAL_VALUES,
        steps,
        summary: "",
      };
    }

    const xNext = x - (fx * (x - xPrev)) / denom;
    const error = Math.abs(xNext - x);

    steps.push({ n, xPrev, x, fxPrev, fx, xNext, error });

    if (error < epsilon || Math.abs(fx) < epsilon) break;

    xPrev = x;
    x = xNext;
  }

  const last = steps[steps.length - 1];
  if (last.error >= epsilon) {
    warnings.push({ message: ERRORS.CONVERGENCE_FAILED });
  }

  return {
    success: true,
    warnings: warnings.length > 0 ? warnings : undefined,
    steps,
    finalAnswer: `r ≈ ${last.xNext}`,
    formulas: [
      "x_{n+1} = x_n - f(x_n) \\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}",
    ],
    convergenceNotes:
      "Հատողների մեթոդը արագացված իտերացիա է, ածանցյալ չի պահանջում։ Տեղային զուգամիտություն՝ f(r)=0 և f'(r)≠0։",
    summary: `Հատողների մեթոդով r ≈ ${last.xNext}։ ${steps.length} իտերացիա։`,
  };
}
