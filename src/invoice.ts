import type { Cents } from "./money.ts";

export interface Line {
  description: string;
  quantity: number;
  unitPrice: Cents;
}

export interface Totals {
  subtotal: Cents;
  tax: Cents;
  total: Cents;
}

/** Sums the lines and applies one tax rate (e.g. 0.07), rounding tax to the nearest cent. */
export function totals(lines: Line[], taxRate: number): Totals {
  const subtotal = lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0);
  const tax = Math.round(subtotal * taxRate);
  return { subtotal, tax, total: subtotal + tax };
}
