import { test } from "node:test";
import assert from "node:assert/strict";
import { formatAmount, parseAmount } from "../src/money.ts";

test("parses whole, decimal and grouped amounts", () => {
  assert.equal(parseAmount("12"), 1200);
  assert.equal(parseAmount("12.5"), 1250);
  assert.equal(parseAmount("1,234.56"), 123456);
});

test("rejects things that are not amounts", () => {
  assert.throws(() => parseAmount("12.345"));
  assert.throws(() => parseAmount("abc"));
});

test("formats cents with grouping", () => {
  assert.equal(formatAmount(123456), "1,234.56");
  assert.equal(formatAmount(-5), "-0.05");
});
