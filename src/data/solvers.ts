export const solverSlugs = [
  "bisection",
  "simple-iteration",
  "newton",
  "secant",
  "simple-iteration-system",
  "jacobi",
  "gauss-seidel",
  "richardson",
  "lu-crout",
  "power-method",
  "inverse-power",
  "jacobi-rotation",
] as const;

export type SolverSlug = (typeof solverSlugs)[number];

export const solverTitles: Record<SolverSlug, string> = {
  bisection: "Հատվածը կիսելու մեթոդը",
  "simple-iteration": "Պարզ իտերացիայի մեթոդը",
  newton: "Նյուտոնի մեթոդը",
  secant: "Հատողների մեթոդը",
  "simple-iteration-system": "Պարզ իտերացիա համակարգի համար",
  jacobi: "Ժակոբիի մեթոդը",
  "gauss-seidel": "Գաուս-Զեյդելի մեթոդը",
  richardson: "Ռիչարդսոնի մեթոդը",
  "lu-crout": "LU մեթոդը / Կրաուտ",
  "power-method": "Աստիճանային մեթոդ",
  "inverse-power": "Հակադարձ աստիճանային մեթոդ",
  "jacobi-rotation": "Պտտման մեթոդ",
};
