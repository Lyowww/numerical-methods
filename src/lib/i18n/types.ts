export type Locale = "hy" | "en";

export interface TheorySection {
  definition: string;
  idea: string;
  algorithm: string[];
  convergence: string;
  formulas: string[];
  pros: string[];
  cons: string[];
}

export interface TopicMessages {
  title: string;
  shortTitle: string;
  description: string;
  keywords: string[];
}

export interface Messages {
  meta: {
    title: string;
    description: string;
    author: string;
  };
  nav: {
    home: string;
    theory: string;
    toggleTheme: string;
    toggleLanguage: string;
  };
  home: {
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    noResults: string;
    theoryLink: string;
    solverLink: string;
  };
  categories: {
    nonlinear: string;
    "linear-systems": string;
    eigenvalues: string;
  };
  theory: {
    badge: string;
    definition: string;
    idea: string;
    algorithm: string;
    formulas: string;
    convergence: string;
    pros: string;
    cons: string;
    openSolver: string;
  };
  solver: {
    badge: string;
    viewTheory: string;
    inputTitle: string;
    solve: string;
    solving: string;
    fillExample: string;
    clear: string;
    copy: string;
    print: string;
    finalAnswer: string;
    convergenceNotes: string;
    summary: string;
    iterationTable: string;
    stepByStep: string;
    notFound: string;
    labels: {
      epsilon: string;
      maxIterations: string;
      matrixB: string;
      matrixA: string;
      vectorC: string;
      vectorB: string;
      vectorX0: string;
      tau: string;
      f: string;
      g: string;
      fp: string;
      a: string;
      b: string;
      x0: string;
      x1: string;
      q: string;
      matrixHint: string;
    };
  };
  topics: Record<string, TopicMessages>;
  theoryContent: Record<string, TheorySection>;
  errors: Record<string, string>;
}
