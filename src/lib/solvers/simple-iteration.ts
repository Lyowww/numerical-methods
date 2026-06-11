import { compileExpression } from "@/lib/math/parser";
import { ERRORS } from "@/lib/errors";
import type { SolverResult } from "./types";

export interface SimpleIterationStep {
  n: number;
  x: number;
  xNext: number;
  diff: number;
}

export interface SimpleIterationInput {
  gExpr: string;
  x0: number;
  epsilon: number;
  maxIterations: number;
  q?: number;
}

export function solveSimpleIteration(
  input: SimpleIterationInput
): SolverResult<SimpleIterationStep> {
  const { gExpr, x0, epsilon, maxIterations, q } = input;

  if (epsilon <= 0) return { success: false, error: ERRORS.EPSILON_POSITIVE, steps: [], summary: "" };
  if (maxIterations <= 0) return { success: false, error: ERRORS.MAX_ITERATIONS, steps: [], summary: "" };
  if (q !== undefined && (q <= 0 || q >= 1)) {
    return { success: false, error: ERRORS.INVALID_Q, steps: [], summary: "" };
  }

  let g: (x: number) => number;
  try {
    g = compileExpression(gExpr);
  } catch {
    return { success: false, error: ERRORS.INVALID_EXPRESSION, steps: [], summary: "" };
  }

  const steps: SimpleIterationStep[] = [];
  let x = x0;
  const warnings = [];

  for (let n = 0; n < maxIterations; n++) {
    let xNext: number;
    try {
      xNext = g(x);
    } catch {
      return { success: false, error: ERRORS.INVALID_EXPRESSION, steps, summary: "" };
    }

    const diff = Math.abs(xNext - x);
    steps.push({ n, x, xNext, diff });

    if (diff < epsilon) break;
    x = xNext;
  }

  const last = steps[steps.length - 1];
  const converged = last.diff < epsilon;

  if (!converged) {
    warnings.push({ message: ERRORS.CONVERGENCE_FAILED });
  }

  let errorEstimate = "";
  if (q !== undefined && steps.length > 0) {
    const x1 = steps[0].xNext;
    const bound = (Math.pow(q, steps.length) / (1 - q)) * Math.abs(x1 - x0);
    errorEstimate = `|r - xₙ| ≤ ${bound.toExponential(4)} (q=${q})`;
  }

  return {
    success: true,
    warnings: warnings.length > 0 ? warnings : undefined,
    steps,
    finalAnswer: `r ≈ ${last.xNext}`,
    formulas: [
      "x_{n+1} = g(x_n)",
      "|r - x_n| \\leq \\frac{q^n}{1-q} |x_1 - x_0|",
    ],
    convergenceNotes:
      `Զուգամիտության բավարար պայման՝ |g'(x)| ≤ q < 1։ ${errorEstimate || "q պարամետրը չի տրվել, սխալի գնահատում չի ցուցադրվում։"}`,
    summary: `Պարզ իտերացիայի մեթոդով գտնվել է r ≈ ${last.xNext}։ Կատարվել է ${steps.length} իտերացիա։ Վերջին տարբերությունը |xₙ₊₁ - xₙ| = ${last.diff.toExponential(4)}։`,
  };
}
