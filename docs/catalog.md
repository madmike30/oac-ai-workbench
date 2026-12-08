# Manage OAC catalog items through MCP

Use the data and catalog endpoint for inventory, folder setup, and item management. Inspect the live tool schema and permissions before choosing an operation. Search can return object types beyond the types accepted by any given write tool. [Oracle tool inventory](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/available-oracle-analytics-cloud-mcp-tools.html) · [Tool metadata](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/visible-mcp-tool-metadata.html) · [MCP permissions](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/permissions-data-catalog-mcp-tools.html)

## Plan and verify a catalog change

| Goal | MCP tool suffix | Evidence to collect |
| --- | --- | --- |
| Inventory an approved folder | `search_catalog` | Resolve the folder first, then limit by folder and type. Follow the returned cursor when needed. Record each relevant item's exact type, path, and ID. |
| Prepare a destination | `create_catalog_folder` | Check for the intended path first. Re-read the created folder under the expected parent. |
| Copy or move an item | `copy_catalog_item`, `move_catalog_item` | Resolve source and destination before the write. Verify both afterward. Reopen the affected item and check its dependencies and consumer access if relevant. |
| Update catalog access | `update_catalog_acl` | Inspect current access, review the exact role or account changes, and apply the authorized update mode on the exact item. Verify effective access after saving. |
| Delete an obsolete item | `delete_catalog_item` | Resolve the exact supported type and target. Check downstream references and obtain explicit approval for deletion and any recursive scope. Re-read the original location afterward. |

For a write, use the item ID returned by search for that operation. Show the action, exact source and destination, intended name, and any access changes in the plan. Use `overwrite: false` for routine copy or move. Keep recursive operations off unless their scope is explicitly approved. If a write times out, read the expected end state before deciding whether it needs a retry. [Oracle MCP safety rules](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/safety-rules.html)

Inspect item permissions through the supported OAC catalog UI when the MCP inventory lacks a read operation. Check workbook and related dataset access separately. If role-based data restrictions are required, verify with an authorized consumer identity that a permitted item or row is visible and an out-of-scope item or row is excluded. [Shared folder and workbook permissions](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/assign-shared-catalog-folder-workbook-permissions.html) · [Dataset row restrictions](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/role-based-filters.html)

## Synthetic catalog example

> In the approved sandbox folder, find **Sales Pipeline Template** and plan a copy named **Sales Pipeline North** under **Regional Review**. Report the source, destination, and whether either the folder or the copy already exists. Leave access settings as they are.

For an authorized execution, create the destination folder if needed, then copy the workbook there. Re-read both locations. The source should still be visible at its original path, and the copy should have a distinct ID at the requested path. For filters, totals, and consumer checks, continue with the [workbook copy example](workbooks.md#synthetic-workbook-copy-example).
