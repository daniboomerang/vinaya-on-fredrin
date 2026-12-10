import type { Cents } from "./money.ts";

export interface Line {
  description: string;
  quantity: number;
  unitPrice: Cents;
}

export interface Totals {
  subtotal: Cents;
  discount: Cents;
  tax: Cents;
  total: Cents;
}

/**
 * Sums the lines, takes an optional percentage discount (0 to 100) off the subtotal,
 * then applies one tax rate (e.g. 0.07) to the discounted subtotal.
 * The discount is rounded to the nearest cent before tax is computed; tax is rounded
 * to the nearest cent on its own.
 */
export function totals(lines: Line[], taxRate: number, discountPercent = 0): Totals {
  if (!(discountPercent >= 0 && discountPercent <= 100)) {
    throw new Error(`discount must be between 0 and 100 percent, got ${discountPercent}`);
  }
  const subtotal = lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0);
  const discount = Math.round((subtotal * discountPercent) / 100);
  const taxable = subtotal - discount;
  const tax = Math.round(taxable * taxRate);
  return { subtotal, discount, tax, total: taxable + tax };
}
