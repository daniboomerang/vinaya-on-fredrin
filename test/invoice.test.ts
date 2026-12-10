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
  assert.deepEqual(result, { subtotal: 101999, tax: 7140, total: 109139 });
});
