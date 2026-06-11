export interface SolverWarning {
  message: string;
}

export interface SolverResult<T = Record<string, unknown>> {
  success: boolean;
  error?: string;
  warnings?: SolverWarning[];
  steps: T[];
  summary: string;
  finalAnswer?: string;
  convergenceNotes?: string;
  formulas?: string[];
}
