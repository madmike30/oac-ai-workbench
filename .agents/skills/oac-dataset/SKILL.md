---
name: oac-dataset
description: Plan, create, reuse, edit, or verify OAC datasets, including Metadata hides and renames, grain, source comments, and business descriptions.
---

# Prepare an OAC dataset

- For a new source, establish [grain and keys](../../../docs/datasets.md#select-the-source-and-grain), then [create and verify through MCP](../../../docs/datasets.md#create-and-verify-a-dataset-through-mcp) where the live schema supports the operation.
- For an existing dataset, use [Edit fields in Metadata](../../../docs/datasets.md#edit-fields-in-metadata) to protect workbook and Agent bindings, batch reversible hides, and diff the saved field list.
- For definitions, use [source comments](../../../docs/datasets.md#recover-database-column-comments) or [business measures and descriptions](../../../docs/datasets.md#define-measures-and-descriptions).

After a schema edit, verify the saved fields and affected consumers. For rename or index changes, check [Agent field inclusion](../../../docs/data-agents.md#index-and-activate-fields).
