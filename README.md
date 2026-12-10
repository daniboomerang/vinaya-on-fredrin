# vinaya-on-fredrin

A small invoice library (amounts in cents, invoice totals) used as a real test bed:
does Vinaya's plan → develop → review workflow run inside Fredrin, with Vinaya's
hooks and CI as the gates?

```sh
npm test
```

`totals(lines, taxRate, discountPercent)` takes an optional percentage discount (0 to 100) off the subtotal before tax, e.g. `totals(lines, 0.07, 10)`.
