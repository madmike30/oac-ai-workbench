---
name: oac-query-verify
description: Query governed Oracle Analytics Cloud datasets or subject areas and verify workbook and Agent results against an independent scoped baseline. Use for aggregate checks, ranking, shares, and filter regressions.
---

# Verify a governed query

1. Resolve the exact dataset or subject area in the catalog and inspect its metadata. Start with the runtime-supported standard analytical query tool. Use Logical SQL when needed for the model or calculation. Source SQL can address a different schema.
2. Define the grain, metrics, currency, and filters. Preserve unspecified dimensions at All. Sample only what is needed to explain results.
3. For a share, calculate the denominator over all eligible rows under the same filters. Apply Top N only to the grouped result. Keep full precision until presentation.
4. Compare the independent baseline with the rendered result. Check visible and inherited filters, row order, zero denominators, and any generated text. If values differ, inspect scope before retrying.
5. Report the verified values and discrepancies. State when the baseline or live query could not run.

For a practical fixture when the toolkit checkout is available, use examples/network-ranking/README.md. A good regression case includes a different currency and nonzero usage outside the displayed ranks.
