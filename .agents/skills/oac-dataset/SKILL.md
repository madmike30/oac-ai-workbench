---
name: oac-dataset
description: Plan, create, reuse, or validate an Oracle Analytics Cloud dataset from an approved connection or file. Use for business column names, descriptions, database comments, enrichment, and grain checks.
---

# Prepare an OAC dataset

Use [Oracle dataset authoring](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/create-dataset-from-connection.html) for connection-specific guidance. In the toolkit checkout, see [source selection and grain](../../../docs/datasets.md#select-the-source-and-grain) and the [Inspector example for dataset descriptions](../../../docs/datasets.md#define-measures-and-descriptions).

1. Identify the business questions, row grain, dimensions, units, time zone, and missing sources. Inventory datasets and approved connections. Reuse an existing dataset after checking its actual grain and fields.
2. Inspect source metadata. Read database dictionary comments through an approved source connection when needed. Inspect the OAC metadata separately and curate business descriptions in the relevant UI.
3. Create or edit only at the approved catalog target. Use the deployed MCP operation if its schema supports the source and exact action. Use the OAC authoring UI for unsupported operations.
4. Reopen the saved dataset and check a small aggregate. Verify units, currency, nulls, row counts, and distinct-count keys. Select geographic roles or codes after measuring location matches.
5. For an Agent-backed dataset, verify the search index and field inclusion in the Agent after renames and additions.

Report the saved path or offline plan, the tested grain and measures, and the sources still needed for requested calculations.
