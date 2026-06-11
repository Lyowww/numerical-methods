import { compileExpression, numericalDerivative } from "@/lib/math/parser";
import { ERRORS } from "@/lib/errors";
import type { SolverResult } from "./types";

export interface NewtonStep {
  n: number;
  x: number;
  fx: number;
  fpx: number;
  xNext: number;
  error: number;
}

export interface NewtonInput {
  fExpr: string;
  fpExpr?: string;
  x0: number;
  epsilon: number;
  maxIterations: number;
}

export function solveNewton(input: NewtonInput): SolverResult<NewtonStep> {
  const { fExpr, fpExpr, x0, epsilon, maxIterations } = input;

  if (epsilon <= 0) return { success: false, error: ERRORS.EPSILON_POSITIVE, steps: [], summary: "" };
  if (maxIterations <= 0) return { success: false, error: ERRORS.MAX_ITERATIONS, steps: [], summary: "" };

  let f: (x: number) => number;
  let fp: (x: number) => number;

  try {
    f = compileExpression(fExpr);
    if (fpExpr && fpExpr.trim()) {
      fp = compileExpression(fpExpr);
    } else {
      fp = (x: number) => numericalDerivative(f, x);
    }
  } catch {
    return { success: false, error: fpExpr ? ERRORS.INVALID_DERIVATIVE : ERRORS.INVALID_EXPRESSION, steps: [], summary: "" };
  }

  const steps: NewtonStep[] = [];
  const warnings = [];
  let x = x0;

  for (let n = 0; n < maxIterations; n++) {
    const fx = f(x);
    const fpx = fp(x);

    if (Math.abs(fpx) < 1e-14) {
      return {
        success: false,
        error: ERRORS.DERIVATIVE_ZERO,
        steps,
        summary: `Իտերացիա ${n}: f'(${x}) ≈ 0`,
      };
    }

    const xNext = x - fx / fpx;
    const error = Math.abs(xNext - x);

    steps.push({ n, x, fx, fpx, xNext, error });

    if (error < epsilon || Math.abs(fx) < epsilon) break;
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
    formulas: ["x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}"],
    convergenceNotes:
      "Տեղային զուգամիտություն՝ f(r)=0, f'(r)≠0 և f, f' անընդհատ են r-ի մոտ։ Գլոբալ զուգամիտության համար անհրաժեշտ է f·f'' > 0 և f(a)·f(b) < 0 [a,b] հատվածում։",
    summary: `Նյուտոնի մեթոդով r ≈ ${last.xNext}։ ${steps.length} իտերացիա, վերջին սխալը ${last.error.toExponential(4)}։`,
  };
}
