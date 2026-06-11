import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(value: number, decimals = 8): string {
  if (!Number.isFinite(value)) return "—";
  if (Math.abs(value) < 1e-12 && value !== 0) return value.toExponential(4);
  const rounded = Number(value.toFixed(decimals));
  return rounded.toString();
}

export function vectorNorm(v: number[]): number {
  return Math.sqrt(v.reduce((sum, x) => sum + x * x, 0));
}

export function vectorDiffNorm(a: number[], b: number[]): number {
  if (a.length !== b.length) return Infinity;
  return vectorNorm(a.map((val, i) => val - b[i]));
}

export function matrixInfinityNorm(m: number[][]): number {
  return Math.max(...m.map((row) => row.reduce((s, x) => s + Math.abs(x), 0)));
}

export function copyMatrix(m: number[][]): number[][] {
  return m.map((row) => [...row]);
}

export function matrixToString(m: number[][], decimals = 6): string {
  return m.map((row) => row.map((x) => formatNumber(x, decimals)).join("\t")).join("\n");
}

export function vectorToString(v: number[], decimals = 6): string {
  return v.map((x) => formatNumber(x, decimals)).join(", ");
}
