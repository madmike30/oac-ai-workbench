---
name: oac-query-verify
description: Query governed OAC data and independently verify workbook and Agent aggregates, rankings, shares, and filter scope.
---

# Verify a governed query

Resolve the catalog item and describe its fields. Start with the supported analytical query tool. Use Logical SQL when required by the model or expression. Define grain, units, currency, and effective scope. Preserve governed restrictions, intended defaults, and mapped selections. Add filters only when the request or intended scope calls for them.

For shares, define the denominator from the question. Use all eligible groups before Top N for share of the full scoped total, or the displayed groups for share within the ranking. Compare the relevant filters, metrics, ordering, zero handling, and prose with the baseline. For a [shared calculation](../../../docs/workbooks.md#reuse-a-calculation-across-workbooks), align the source, grouping, and filters across workbooks.

Run the [offline ranking demo](../../../examples/sales-pipeline/README.md#run-the-offline-demo) for a credential-free example.
