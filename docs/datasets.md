# Model a governed dataset

## Select the source and grain

Write down the business questions and a grain such as one row per sales opportunity. Validate a business key and quantify duplicates, missing dimension members, source freshness, and representative totals. Confirm whether timestamps are UTC or local. Record whether currency is upstream-normalized or remains a row attribute. Keep quantities with different units as separate measures.

Inventory existing catalog objects and approved connections. Describe the source before creating another dataset. For a known database table, confirm the owner, table, accessible columns, source key, and pushdown or extract behavior. When no suitable dataset exists, use a documented dataset creation tool if available or use OAC **Create → Dataset**. Choose the approved connection, select the table or enter supported source SQL, set roles, and save to the intended folder. Use the authorized location and permission model for the environment.

Provision enough dimensions to answer the actual questions. For example, keep the opportunity ID, reporting account, owning sales team, stage, and region. Keep unassigned opportunities visible as a defined data-quality state. Evaluate join fanout before adding external sources. A displayed customer name and account hierarchy can have different grains.

[Create a dataset from a connection](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/create-dataset-from-connection.html) · [Add a table with a SQL statement](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/add-table-dataset-using-sql-statement.html)

## Create and verify a dataset through MCP

Start on the [data and catalog endpoint](mcp.md#endpoint-and-tool-discovery). Oracle documents dataset creation as a preview capability. Check the tools exposed to your signed-in identity and the input schema for `oracle_analytics-save_catalog_content`. Confirm that it supports dataset creation and the chosen source. Use **Create → Dataset** in OAC when the required capability is unavailable. [Oracle MCP overview](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/access-oracle-analytics-cloud-mcp-server.html) · [MCP permissions](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/permissions-data-catalog-mcp-tools.html)

1. **Resolve the source and destination.** Use `oracle_analytics-search_catalog` to find the existing connection and target folder. When exposed, use `oracle_analytics-browse_connection_objects` to inspect schemas, tables, and columns. Check for an existing dataset with the exact name in the target folder before creating one. Verify the grain, the join keys, and the expected source count and total. [Oracle dataset creation example](https://blogs.oracle.com/analytics/create-oracle-analytics-datasets-through-conversation-with-mcp)
2. **Create the dataset.** Specify the source tables, selected columns, join type and keys, filters, dataset name, and destination. Call the save tool using the deployed schema and its approval flow. If the save times out, search the exact destination and inspect any matching item before retrying. For a file source, follow the upload mechanism exposed by the deployed tool before calling save. [Oracle MCP safety rules](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/safety-rules.html) · [Synthetic CSV for file-based creation](../examples/sales-pipeline/opportunities.csv)
3. **Read back the definition.** Resolve the saved item and read `content://catalog/datasets/{id}` when the server and client expose catalog resource reads. Otherwise, inspect the definition in the OAC dataset editor. Compare the sources, joins, columns, filters, and destination with the requested configuration. [Oracle saved definition example](https://blogs.oracle.com/analytics/create-oracle-analytics-datasets-through-conversation-with-mcp)
4. **Verify the data separately.** Call `oracle_analytics-describe_data` for the saved item. Query row count, distinct opportunity count, null account names, and total pipeline in the defined currency. Use the saved item's returned reference and the analytical query tool available on that endpoint. Compare with independent source totals. Any change in count or amount needs an explanation before downstream use. [Oracle query workflow](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/common-workflows.html)

### Synthetic Opportunities and Accounts example

Use these fabricated rows in two tables on an approved sandbox connection if you want to exercise the join. The existing file-based example is a separate fixture.

| Opportunity ID | Account ID | Status | Currency | Pipeline amount |
| --- | --- | --- | --- | ---: |
| O-101 | A-10 | Open | USD | 60,000 |
| O-102 | A-20 | Open | USD | 40,000 |
| O-103 | A-99 | Open | USD | 10,000 |
| O-104 | A-10 | Closed | USD | 500,000 |
| O-105 | A-20 | Open | EUR | 700,000 |

| Account ID | Account name |
| --- | --- |
| A-10 | Juniper Supply |
| A-20 | Harbor Goods |

> Use the approved sandbox connection to create a dataset named **Open USD Pipeline by Account**. Keep one row per opportunity. Left join Opportunities to Accounts on Account ID, keep the listed business fields, and retain only Open USD opportunities. Save in the approved sandbox folder. Read back the saved definition and reconcile the data with the synthetic source rows.

Expected result is **3 rows, 3 distinct opportunity IDs, $110,000 total, and 1 unmatched account**. The unmatched opportunity contributes $10,000. This catches both a join that drops that row and a join that duplicates an opportunity.

## Edit fields in Metadata

Resolve the existing dataset by exact catalog path and type. Check the live tool schema for the requested field edit. If the connector can describe the dataset but cannot change its fields, use the dataset editor for the mutation and keep MCP for baseline and readback. If the deployed `oracle_analytics-describe_data` schema offers `includeSemanticDescriptions`, set it to `false` for an authored schema diff. Keep semantic descriptions enabled when verifying the Agent index.

1. **Plan against the saved fields.** Record expected hides, renames, descriptions, and the fields referenced by workbook visuals, filters, calculations, or Agent mappings. For empty-column cleanup, confirm null coverage at the appropriate source scope. Use Hide for reversible cleanup. Keep dependent fields available and account for any intentional binding changes.
2. **Prepare one editor.** Open the exact dataset and table, select **Results** in the Preparation Script, switch to **Metadata**, and turn off **Use sample data**. Give the grid enough width for **Hidden**. Widen the viewport or collapse the Column Action Panel if it covers the checkbox. If OAC reports that another tab saved a new version, reload the saved state and reconcile the remaining changes before continuing.
3. **Hide exact ranges.** Select the first target row and Shift-select the last row in a contiguous range. Check the highlighted names against the plan before acting. Click the **Hidden** checkbox on the first selected row. For a group, the row-specific **Options → Hide** command affects a single column. If using browser automation, confirm the checkbox itself receives the click. Check the affected rows or the **Hide Column** steps in the Preparation Script. A browser timeout can occur after the edit takes effect. Inspect the state before retrying and apply only the remaining changes.
4. **Apply targeted renames and descriptions.** Activate the exact name cell and confirm the active editor contains the expected source label. Enter and confirm the prepared name, then check the rename in the Preparation Script. After saving, resolve the same dataset and diff its described fields against the plan. Check the hidden names, each old-to-new mapping, and retained dependencies.
5. **Verify consumers.** Reopen the [saved workbook](workbooks.md#consumer-acceptance) and exercise its affected filters or measures. If a Data Agent uses the dataset, verify [indexing and field inclusion](data-agents.md#index-and-activate-fields) after a rename and run a representative [scoped question](data-agents.md#acceptance-tests).

Verify **Treat As** and aggregation independently of column position. The Metadata editor tested here had no saved column ordering control. Oracle documents **Reorder Columns** for a data flow output. Use that workflow only when a data flow output is in scope. [Oracle data flow steps](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/what-steps-can-i-use-organize-integrate-my-data.html)

[Oracle Metadata editing](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/configure-columns-properties-dataset.html) · [Oracle Hide Column behavior](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/hide-column-dataset.html) · [Oracle Preparation Script](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/edit-data-preparation-script.html)

## Recover database column comments

This read-only Oracle Database query requires access to the source connection. Bind the actual identifier spellings recorded in the dictionary. For ordinary unquoted identifiers this means uppercase values.

```sql
SELECT column_name, comments
FROM all_col_comments
WHERE owner = :owner_name
  AND table_name = :table_name
  AND comments IS NOT NULL
ORDER BY column_name;
```

Use the physical database connection or its approved metadata interface. An OAC dataset or subject area query exposes governed logical objects and need not expose physical dictionary tables. The Oracle documentation describes the dictionary and OAC descriptions separately, so check what appears in the dataset before assuming propagation. Map approved source comments to the corresponding dataset fields, edit them into business language, and read back the OAC AI Descriptions. Keep dictionary lookups separate from fact data joins. Record fields for which no source definition was found.

[Oracle Database ALL_COL_COMMENTS](https://docs.oracle.com/en/database/oracle/oracle-database/19/refrn/ALL_COL_COMMENTS.html) · [OAC AI Descriptions](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/add-ai-descriptions-dataset.html)

## Define measures and descriptions

The Inspector walkthrough shows how to draft and edit a dataset-level description. Check that it accurately states the dataset's purpose and grain, then define the individual fields below. [Dataset Inspector walkthrough](https://blogs.oracle.com/analytics/oracle-analytics-ai-assistant-for-dataset-descriptions)

Example description for the synthetic dataset. One row per sales opportunity, with the owning team, sales region, stage, open or closed status, and pipeline value in source currency. Use it to compare open pipeline within a single currency.

| Field type | Describe and verify |
| --- | --- |
| Money | Transaction currency, amount type, aggregation, and conversion rules. Distinguish open pipeline value, booked revenue, and weighted forecast. |
| Usage | Natural unit, eligible records, sum behavior, and treatment of missing values. |
| Identity | Stable key, business display name, hierarchy level, and distinct count policy. |
| Geography | Location meaning, standard code where appropriate, and match coverage. Use the dataset definition to distinguish sales territory from account location. |
| Ratios | Numerator, denominator, filters, handling of zero, and where computation belongs. |

Verify changes against an aggregate from a known scope. For margin, expected revenue, or invoice reconciliation, explicitly record required inputs and current gaps. Keep absent measures unavailable. For Agent use, finish by [checking the index and field enablement](data-agents.md#index-and-activate-fields).
