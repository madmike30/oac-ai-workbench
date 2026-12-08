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

When comparing a [shared calculation across workbooks](../../../docs/workbooks.md#reuse-a-calculation-across-workbooks), align the common data source, grouping, and filters before checking values against the baseline.

In the toolkit checkout, run the [offline sales pipeline demo](../../../examples/sales-pipeline/README.md#run-the-offline-demo) to verify filtered rankings and full denominators without OAC. The fixture has a second currency, closed deals, and teams outside the displayed ranks.
