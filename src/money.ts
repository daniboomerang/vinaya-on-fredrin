/** Amounts are integer cents so arithmetic never drifts. */
export type Cents = number;

/** Parses "12", "12.5", "12.50" or "1,234.56" into cents. Throws on anything else. */
export function parseAmount(input: string): Cents {
  const clean = input.trim().replace(/,/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) {
    throw new Error(`not an amount: ${JSON.stringify(input)}`);
  }
  const [whole, fraction = ""] = clean.split(".");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

/** Formats cents as "1,234.56". */
export function formatAmount(cents: Cents): string {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  const whole = Math.floor(abs / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const fraction = (abs % 100).toString().padStart(2, "0");
  return `${sign}${whole}.${fraction}`;
}
