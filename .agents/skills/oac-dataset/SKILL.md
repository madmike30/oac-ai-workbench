---
name: oac-dataset
description: Plan, create, reuse, or verify an Oracle Analytics Cloud dataset from an approved connection or file. Use for MCP dataset creation and readback, joins and grain, business descriptions, database comments, and enrichment.
---

# Prepare an OAC dataset

In the toolkit checkout, see [source selection and grain](../../../docs/datasets.md#select-the-source-and-grain), [create and verify a dataset through MCP](../../../docs/datasets.md#create-and-verify-a-dataset-through-mcp), and the [Inspector example for dataset descriptions](../../../docs/datasets.md#define-measures-and-descriptions). [Oracle MCP dataset example](https://blogs.oracle.com/analytics/create-oracle-analytics-datasets-through-conversation-with-mcp) · [Oracle dataset authoring](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/create-dataset-from-connection.html)

1. Identify the business questions, row grain, dimensions, units, time zone, and missing sources. Inventory datasets and approved connections. Reuse an existing dataset after checking its actual grain and fields.
2. Inspect source metadata. Read database dictionary comments through an approved source connection when needed. Inspect the OAC metadata separately and curate business descriptions in the relevant UI.
3. Resolve the exact catalog target and inspect the live `save_catalog_content` schema for the requested dataset source and action. Use the OAC authoring UI when the required operation is unavailable. If a write times out, check the destination before retrying.
4. Re-read the saved definition through an exposed catalog resource or OAC editor, then describe the saved fields and query a known aggregate. Check row count against distinct business keys and reconcile totals and nulls after joins. Select geographic roles or codes after measuring location matches.
5. For an Agent-backed dataset, verify the search index and field inclusion in the Agent after renames and additions.

Report the saved path or offline plan, the tested grain and measures, and the sources still needed for requested calculations.
