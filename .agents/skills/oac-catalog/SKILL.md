---
name: oac-catalog
description: Inventory and manage Oracle Analytics Cloud catalog items through MCP. Use for folder setup, catalog copies or moves, and authorized deletion or access changes with readback.
---

# Manage the OAC catalog

Use the [catalog guide](../../../docs/catalog.md#plan-and-verify-a-catalog-change) for operation selection and the [synthetic catalog example](../../../docs/catalog.md#synthetic-catalog-example) for a folder and workbook copy. [Oracle MCP tool inventory](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/available-oracle-analytics-cloud-mcp-tools.html)

1. Inspect the live data and catalog endpoint and resolve the exact source and destination by type, path, and ID. Scope search to the requested folder and follow pagination if needed.
2. Identify the approved operation and affected items. Use the tool's approval flow, leave overwrite disabled for routine copies or moves, and verify access and downstream references when relevant. An ACL change requires the current access and the intended change before applying it.
3. Re-read the expected catalog state after a write or timeout. For a moved or copied workbook, confirm that the new location opens. For access changes, check the intended consumer scope separately from the workbook's presentation settings.

For changing a workbook's filters, layout, or shared measures after a copy, use the [workbook skill](../oac-workbook/SKILL.md).
