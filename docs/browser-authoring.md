# Author and verify OAC in the browser

Use the signed-in OAC browser when a required step is unavailable through the deployed connector, when the user chooses the UI, or when a saved result needs interactive verification. Use the native editor and the current user's approved access. If sign-in is needed, hand the sign-in tab to the user. After sign-in or an interrupted write, reopen the exact item or destination and resume from the first unverified step. [Verify a saved item location](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/verifying-items-location-catalog.html)

## Capture the business requirements before editing

| Decision | Record before building |
| --- | --- |
| Audience and decision | Who opens the output, what decision it supports, and what detail they must be able to reach. |
| Source and grain | Approved source, business key, grain, refresh or as-of date, time zone where relevant, and any missing dependencies. |
| Measures | Business definitions, units, currency basis, aggregation, eligible statuses, and null or zero handling. For ratios, define the full denominator and when ranking occurs. |
| Filters and access | Intended defaults, interactive filters and their scope, any Agent mappings, and the roles or data restrictions that apply. |
| Verification and destination | Exact catalog destination, copy or update intent, a baseline with expected values or tolerance, and the consumer actions to test. |

If an input is missing, explain which measure it prevents. For example, an opportunities extract without costs can support open pipeline amounts. Display margin as unavailable until the cost source and its matching grain are established.

## Work in the native editors

| Step | What to do and verify |
| --- | --- |
| **Dataset** | Open **Create → Dataset** and select the approved connection or file. For joins, verify the fact grain, join direction and keys, then reopen the saved dataset and reconcile record count, distinct keys, and an aggregate. If using the Assistant, set AI descriptions and synonyms for the relevant business fields and check the completed index. [Edit existing fields in Metadata](datasets.md#edit-fields-in-metadata) · [Clean up and order a saved dataset](datasets.md#clean-up-and-order-an-existing-dataset) · [Dataset authoring](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/create-dataset-from-connection.html) · [Indexing](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/index-dataset.html) |
| **Workbook** | Open the exact saved artifact in Edit. Check whether filters apply to the workbook, canvas, or visualization. Use **Preview → Configure Presentation** for consumer settings on releases with that layout. Save, then reopen the catalog item in View to check the original author state, filter response, and a representative drill. If access is in scope, repeat under an authorized consumer identity. [Filter scopes](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/filter-scopes.html) · [Configure presentation](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/configure-presentation-settings.html) |
| **Data Agent** | Verify indexing and **Use In Agent**, then confirm the Agent filter, workbook parameter, and attachment mapping. Use workbook View or Preview to test the attached Data Agent. In Edit, the workbook Assistant can answer from the dataset. Run the same question under two workbook filter selections and check both results. [Agent availability in workbooks](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/make-oracle-analytics-ai-agent-available-workbook.html) · [Filter mappings](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/attach-ai-agent-configure-filter-mappings-workbook.html) |
| **Data flow** | If the task requires a data flow and catalog discovery is the only exposed MCP capability for it, use the documented OAC editor. Validate a proposed derived expression and reconcile the output dataset with a scoped baseline before using it downstream. [Data Flow Editor Assistant](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/use-ai-assistant-create-data-flows.html) |

## Diagnose and record the result

- Use visible labels and confirm the artifact, mode, and selected control before saving. When the UI is blocked or ambiguous, read the current state before repeating an action.
- For a failing query or unresolved workbook parameter, use the available **Developer → Performance Tools** in the editor if authorized. Check the logical query and actual filters or parameter values. Keep live query text, logs, and screenshots in their authorized location. [Oracle Developer Options](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/developer-options.html)
- In consumer mode, compare numbers to the independent baseline. Check the displayed table, any narrative, and access restrictions separately. Report the saved destination, which checks passed, and which remain unverified.

## Synthetic browser handoff

> A sales operations reviewer needs to compare open USD pipeline by team and drill to opportunities. Use one row per opportunity, keyed by Opportunity ID. The copy opens in North, with region available to change in View. Sum open USD amounts and count distinct opportunities. If you show Top 2 shares, calculate the denominator before ranking. Leave unrelated filters at All. No margin is available without costs.

Use the [synthetic opportunity fixture](../examples/sales-pipeline/opportunities.csv). In View, verify North at $195,000 and South at $174,000. Central has one eligible opportunity with a $0 total, so pipeline share is unavailable. If an embedded Agent is in scope, try a simple total question with the region selected only in the workbook. Test the compound ranking question separately. [Synthetic baseline](../examples/sales-pipeline/expected.json)
