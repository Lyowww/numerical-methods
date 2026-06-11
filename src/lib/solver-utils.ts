import { matrixToString, vectorToString } from "@/lib/utils";

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}

export function printResult(elementId: string): void {
  const element = document.getElementById(elementId);
  if (!element) return;

  const printWindow = window.open("", "_blank");
  if (!printWindow) return;

  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="hy">
    <head>
      <meta charset="utf-8">
      <title>Թվային մեթոդներ — Լուծում</title>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
      <style>
        body { font-family: 'Noto Sans Armenian', Arial, sans-serif; padding: 2rem; max-width: 900px; margin: 0 auto; }
        table { border-collapse: collapse; width: 100%; margin: 1rem 0; }
        th, td { border: 1px solid #ccc; padding: 0.5rem; text-align: left; font-size: 12px; }
        th { background: #f5f5f5; }
        h1 { font-size: 1.5rem; }
        .author { color: #666; font-size: 0.875rem; margin-bottom: 2rem; }
        @media print { body { padding: 0; } }
      </style>
    </head>
    <body>
      <h1>Թվային մեթոդներ — Լուծում</h1>
      <p class="author">Պատրաստել է Լյովա Հովհաննիսյանը, ԻԿՄ ՏԱ 3-րդ կուրսի ուսանող</p>
      ${element.innerHTML}
    </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => printWindow.print(), 500);
}

export function buildSolutionText(parts: string[]): string {
  return parts.filter(Boolean).join("\n\n");
}

export { matrixToString, vectorToString };
