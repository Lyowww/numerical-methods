"use client";

import "katex/dist/katex.min.css";
import { useEffect, useState } from "react";
import { BlockMath, InlineMath } from "react-katex";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/lib/utils";
import { Sigma } from "lucide-react";

interface MathDisplayProps {
  math: string;
  block?: boolean;
  className?: string;
}

export function MathDisplay({ math, block = false, className }: MathDisplayProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    if (block) {
      return (
        <div className={cn("math-block my-4", className)}>
          <code className="text-sm whitespace-pre-wrap">{math}</code>
        </div>
      );
    }
    return <code className={cn("math-inline text-sm", className)}>{math}</code>;
  }

  if (block) {
    return (
      <div className={cn("math-block my-4", className)}>
        <BlockMath math={math} errorColor="#ef4444" renderError={() => <code className="text-sm">{math}</code>} />
      </div>
    );
  }
  return (
    <span className={cn("math-inline", className)}>
      <InlineMath math={math} errorColor="#ef4444" renderError={() => <code>{math}</code>} />
    </span>
  );
}

interface FormulaBlockProps {
  formulas: string[];
  title?: string;
}

export function FormulaBlock({ formulas, title = "Բանաձևեր" }: FormulaBlockProps) {
  return (
    <section className="formula-section">
      <div className="formula-section-header">
        <Sigma className="h-4 w-4 text-primary" />
        {title}
      </div>
      <div className="divide-y divide-border p-4 sm:p-5 space-y-0">
        {formulas.map((f, i) => (
          <div key={i} className={cn(i > 0 && "pt-4", i < formulas.length - 1 && "pb-4")}>
            <MathDisplay math={f} block />
          </div>
        ))}
      </div>
    </section>
  );
}

export function matrixToLatex(matrix: number[][], decimals = 6): string {
  const rows = matrix
    .map((row) => row.map((v) => formatNumber(v, decimals)).join(" & "))
    .join(" \\\\ ");
  return `\\begin{bmatrix} ${rows} \\end{bmatrix}`;
}

interface MatrixMathProps {
  matrix: number[][];
  title?: string;
  decimals?: number;
  className?: string;
}

export function MatrixMath({ matrix, title, decimals = 6, className }: MatrixMathProps) {
  if (!matrix.length) return null;

  return (
    <div className={cn("space-y-2", className)}>
      {title && <p className="text-sm font-medium text-muted-foreground">{title}</p>}
      <MathDisplay math={matrixToLatex(matrix, decimals)} block />
    </div>
  );
}
