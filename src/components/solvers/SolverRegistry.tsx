"use client";

import { useTranslations } from "@/components/layout/LocaleProvider";
import { BisectionSolver } from "./BisectionSolver";
import { SimpleIterationSolver } from "./SimpleIterationSolver";
import { NewtonSolver } from "./NewtonSolver";
import { SecantSolver } from "./SecantSolver";
import { SystemSolver } from "./SystemSolvers";
import { EigenSolver } from "./EigenvalueSolvers";

const solverMap: Record<string, React.ComponentType> = {
  bisection: BisectionSolver,
  "simple-iteration": SimpleIterationSolver,
  newton: NewtonSolver,
  secant: SecantSolver,
  "simple-iteration-system": () => <SystemSolver type="simple-iteration-system" />,
  jacobi: () => <SystemSolver type="jacobi" />,
  "gauss-seidel": () => <SystemSolver type="gauss-seidel" />,
  richardson: () => <SystemSolver type="richardson" />,
  "lu-crout": () => <SystemSolver type="lu-crout" />,
  "power-method": () => <EigenSolver type="power-method" />,
  "inverse-power": () => <EigenSolver type="inverse-power" />,
  "jacobi-rotation": () => <EigenSolver type="jacobi-rotation" />,
};

export function SolverRegistry({ slug }: { slug: string }) {
  const t = useTranslations();
  const Component = solverMap[slug];
  if (!Component) return <p className="text-muted-foreground">{t.solver.notFound}</p>;
  return <Component />;
}
