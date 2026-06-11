"use client";

import { formatNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { MatrixMath } from "@/components/math/MathDisplay";

interface IterationTableProps {
  headers: string[];
  rows: (string | number)[][];
  className?: string;
  highlightLastRow?: boolean;
}

export function IterationTable({
  headers,
  rows,
  className,
  highlightLastRow = true,
}: IterationTableProps) {
  return (
    <div className={cn("math-table-wrap", className)}>
      <table className="math-table">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              className={cn(
                highlightLastRow && ri === rows.length - 1 && "bg-primary/8 font-medium"
              )}
            >
              {row.map((cell, ci) => (
                <td key={ci}>{typeof cell === "number" ? formatNumber(cell) : cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface MatrixDisplayProps {
  matrix: number[][];
  title?: string;
  decimals?: number;
  useLatex?: boolean;
}

export function MatrixDisplay({
  matrix,
  title,
  decimals = 6,
  useLatex = true,
}: MatrixDisplayProps) {
  if (useLatex) {
    return <MatrixMath matrix={matrix} title={title} decimals={decimals} />;
  }

  return (
    <div className="space-y-2">
      {title && <p className="text-sm font-medium text-muted-foreground">{title}</p>}
      <IterationTable
        headers={matrix[0]?.map((_, i) => `j = ${i + 1}`) ?? []}
        rows={matrix.map((row, i) => [`i = ${i + 1}`, ...row.map((v) => formatNumber(v, decimals))])}
        highlightLastRow={false}
      />
    </div>
  );
}
