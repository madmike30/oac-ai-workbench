# Model a governed dataset

## Select the source and grain

Write down the business questions and a grain such as one row per sales opportunity. Validate a business key and quantify duplicates, missing dimension members, source freshness, and representative totals. Confirm whether timestamps are UTC or local. Record whether currency is upstream-normalized or remains a row attribute. Keep quantities with different units as separate measures.

Inventory existing catalog objects and approved connections. Describe the source before creating another dataset. For a known database table, confirm the owner, table, accessible columns, source key, and pushdown or extract behavior. When no suitable dataset exists, use a documented dataset creation tool if available or use OAC **Create → Dataset**. Choose the approved connection, select the table or enter supported source SQL, set roles, and save to the intended folder. Use the authorized location and permission model for the environment.

Provision enough dimensions to answer the actual questions. For example, keep the opportunity ID, reporting account, owning sales team, stage, and region. Keep unassigned opportunities visible as a defined data-quality state. Evaluate join fanout before adding external sources. A displayed customer name and account hierarchy can have different grains.

[Create a dataset from a connection](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/create-dataset-from-connection.html) · [Add a table with a SQL statement](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/add-table-dataset-using-sql-statement.html)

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
