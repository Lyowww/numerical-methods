export type TopicCategory = "nonlinear" | "linear-systems" | "eigenvalues";

export interface Topic {
  id: string;
  slug: string;
  category: TopicCategory;
  hasSolver: boolean;
  solverSlug?: string;
  icon: string;
}

export const topics: Topic[] = [
  { id: "1", slug: "nonlinear-equation", category: "nonlinear", hasSolver: false, icon: "ƒ" },
  { id: "2", slug: "bisection", category: "nonlinear", hasSolver: true, solverSlug: "bisection", icon: "½" },
  { id: "3", slug: "simple-iteration", category: "nonlinear", hasSolver: true, solverSlug: "simple-iteration", icon: "↻" },
  { id: "4", slug: "newton-local", category: "nonlinear", hasSolver: true, solverSlug: "newton", icon: "N" },
  { id: "5", slug: "newton-global", category: "nonlinear", hasSolver: true, solverSlug: "newton", icon: "N" },
  { id: "6", slug: "secant", category: "nonlinear", hasSolver: true, solverSlug: "secant", icon: "∕" },
  { id: "7", slug: "simple-iteration-system", category: "linear-systems", hasSolver: true, solverSlug: "simple-iteration-system", icon: "Σ" },
  { id: "8", slug: "jacobi", category: "linear-systems", hasSolver: true, solverSlug: "jacobi", icon: "J" },
  { id: "9", slug: "gauss-seidel", category: "linear-systems", hasSolver: true, solverSlug: "gauss-seidel", icon: "G" },
  { id: "10", slug: "richardson", category: "linear-systems", hasSolver: true, solverSlug: "richardson", icon: "R" },
  { id: "11", slug: "lu-crout", category: "linear-systems", hasSolver: true, solverSlug: "lu-crout", icon: "LU" },
  { id: "12", slug: "power-method", category: "eigenvalues", hasSolver: true, solverSlug: "power-method", icon: "λ" },
  { id: "13", slug: "inverse-power", category: "eigenvalues", hasSolver: true, solverSlug: "inverse-power", icon: "λ⁻¹" },
  { id: "14", slug: "jacobi-rotation", category: "eigenvalues", hasSolver: true, solverSlug: "jacobi-rotation", icon: "↻λ" },
];

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

export function getTopicsByCategory(category: TopicCategory): Topic[] {
  return topics.filter((t) => t.category === category);
}
