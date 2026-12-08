---
name: oac-dataset
description: Plan, create, reuse, edit, or verify OAC datasets, including in-place cleanup, field ordering, grain, source comments, and business descriptions.
---

# Prepare an OAC dataset

- For a new source, establish [grain and keys](../../../docs/datasets.md#select-the-source-and-grain), then [create and verify through MCP](../../../docs/datasets.md#create-and-verify-a-dataset-through-mcp) where the live schema supports the operation.
- For reversible hides and labels, follow [Edit fields in Metadata](../../../docs/datasets.md#edit-fields-in-metadata). For trimming source columns, ordering existing fields, or consolidating calculations, follow [Clean up and order an existing dataset](../../../docs/datasets.md#clean-up-and-order-an-existing-dataset). For a change that could break an existing consumer, rehearse on a dataset copy with a representative workbook already bound to it when one is affected.
- For definitions, use [source comments](../../../docs/datasets.md#recover-database-column-comments) or [business measures and descriptions](../../../docs/datasets.md#define-measures-and-descriptions).

After a schema edit, verify the saved fields and affected consumers. For rename or index changes, check [Agent field inclusion](../../../docs/data-agents.md#index-and-activate-fields).
