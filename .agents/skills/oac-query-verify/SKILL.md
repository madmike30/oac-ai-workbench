---
name: oac-query-verify
description: Query governed OAC data and independently verify workbook and Agent aggregates, rankings, shares, and filter scope.
---

# Verify a governed query

Resolve the catalog item and describe its fields. Start with the supported analytical query tool. Use Logical SQL when required by the model or expression. Define grain, units, currency, and effective filters. Leave unspecified dimensions at All.

Calculate the full filtered denominator before applying Top N to grouped results. Compare filter scope, order, metrics, zero handling, and any prose with the baseline. For a [shared calculation](../../../docs/workbooks.md#reuse-a-calculation-across-workbooks), align the source, grouping, and filters across workbooks.

Run the [offline ranking demo](../../../examples/sales-pipeline/README.md#run-the-offline-demo) for a credential-free example.
