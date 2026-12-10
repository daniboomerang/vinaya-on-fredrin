import { test } from "node:test";
import assert from "node:assert/strict";
import { totals } from "../src/invoice.ts";

test("sums lines and applies tax", () => {
  const result = totals(
    [
      { description: "Design", quantity: 2, unitPrice: 50000 },
      { description: "Hosting", quantity: 1, unitPrice: 1999 },
    ],
    0.07,
  );
  assert.deepEqual(result, { subtotal: 101999, discount: 0, tax: 7140, total: 109139 });
});

test("applies a percentage discount to the subtotal before tax", () => {
  const result = totals([{ description: "Design", quantity: 1, unitPrice: 1000 }], 0.1, 15);
  assert.deepEqual(result, { subtotal: 1000, discount: 150, tax: 85, total: 935 });
});

test("rounds the discount to the cent before computing tax", () => {
  // 12.5% of 100 = 12.5 -> 13, so tax is 20% of 87 = 17.4 -> 17.
  // Taxing the unrounded 87.5 instead would give 17.5 -> 18.
  assert.deepEqual(totals([{ description: "A", quantity: 1, unitPrice: 100 }], 0.2, 12.5), {
    subtotal: 100,
    discount: 13,
    tax: 17,
    total: 104,
  });
});

test("accepts the 0 and 100 percent bounds", () => {
  const lines = [{ description: "Design", quantity: 1, unitPrice: 1000 }];
  assert.deepEqual(totals(lines, 0.1, 0), { subtotal: 1000, discount: 0, tax: 100, total: 1100 });
  assert.deepEqual(totals(lines, 0.1, 100), { subtotal: 1000, discount: 1000, tax: 0, total: 0 });
});

test("refuses a discount outside 0 to 100 percent, naming the value", () => {
  const lines = [{ description: "Design", quantity: 1, unitPrice: 1000 }];
  assert.throws(() => totals(lines, 0.1, -5), /-5/);
  assert.throws(() => totals(lines, 0.1, 100.5), /100\.5/);
});
