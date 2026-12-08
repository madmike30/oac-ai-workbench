# Develop and verify a workbook

Design around the decisions a consumer needs to make. Define the scope and units at the top of the workbook. A KPI overview can lead to a ranked team or account chart and a detail pivot for drilling. Keep financial input gaps readable near the summary when requested.

## Choose visuals by the question they answer

| Question | Visual | Consumer check |
| --- | --- | --- |
| Which categories lead and by how much? | Sorted bar and exact table | Sorting measure, currency, and tie behavior |
| Do pipeline share and opportunity count share diverge? | Scatter and exact table | Axis units, denominator scope, and mark details |
| How does pipeline value vary by region? | Map by sales geography | Geographic role, ambiguous codes, matches, and filter response |
| How does pipeline value flow across ordered groups? | Sankey | Ordered stages, consistent weight units, Top-N scope, and missing values |
| How concentrated is the mix? | Treemap or a short narrative | Meaning of size or color, and agreement with exact totals |

Keep point size and color meaningful and label their encodings. Map shading can represent pipeline value. Use categorical colors when the visual needs to distinguish sales teams. Verify contrast and readable labels in the consumer layout.

Use a short subtitle that tells the consumer what the view answers. A **title tooltip** explains how to interpret a view. **Data point tooltips** identify the mark and show the supporting values. For the ranking scatter, include the sales team, open pipeline value, and opportunity count. On a map with multiple layers, configure and check each relevant layer. A text or narrative view can explain its purpose inline when it has no data-point tooltip.

In the January release post, look for the tooltip examples under **Exploring, dashboarding, and storytelling**. Use the map and layered-chart examples to choose which values belong on hover, then check them in consumer view. [Tooltip examples](https://blogs.oracle.com/analytics/oac-jan-2025-update)

[Rich text titles](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/customize-visualization-titles.html) · [Title tooltips](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/configure-visualization-title-tooltip.html) · [Custom data point tooltips](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/create-custom-data-point-tooltips.html) · [Review location matches](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/review-location-matches-map.html)

## Publish to the intended catalog location

Read the current catalog artifact when updating an existing workbook. Preserve the layout and behavior outside the request. Where MCP exposes experimental workbook save, resolve the actual object or parent folder ID, validate workbook content for that instance, and obtain authorization for the exact create or replace action. Follow the tool schema for payload and readback. Use the editor when it offers the supported operation. A PNG or PDF export provides presentation evidence and cannot verify interactive behavior.

For generated workbook JSON, use a documented authoring pipeline that checks runtime compatibility and grammar before save. Oracle's public [template-first authoring sample](sources.md#upstream-repositories) is an upstream option. Validate the saved workbook as a consumer before treating a JSON file or successful tool response as completion.

Oracle's regional workbook example shows how to verify the catalog location and active filters on each saved copy. [Regional workbook example](https://blogs.oracle.com/analytics/automating-oracle-analytics-workbook-creation-and-organization-with-mcp)

[Oracle MCP workbook save](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/available-oracle-analytics-cloud-mcp-tools.html) · [Oracle MCP safety rules](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/safety-rules.html)

## Copy and verify a workbook through MCP

Use the [data and catalog endpoint](mcp.md#endpoint-and-tool-discovery). A catalog copy creates a separate workbook from the saved source. Review any referenced datasets, connections, shared calculations, and data actions before treating the copy as independent. [Oracle copy tool](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/copy-catalog-item-preview.html)

1. **Resolve the template and destination.** Use `oracle_analytics-search_catalog` to match the source workbook and destination folder by type and exact path. Record the source ID, its saved default filters, and one known total. Check whether the destination name already exists and confirm the scope of the approved copy.
2. **Copy and resolve the new item.** When available, use `oracle_analytics-copy_catalog_item` with the resolved source ID, destination folder ID, new name, and `overwrite: false`. Follow the live schema's approval flow. Search the destination and confirm the copy has its own workbook ID. If the call times out, check that destination before retrying. [Catalog operations and readback](catalog.md#plan-and-verify-a-catalog-change)
3. **Customize the copy.** Change its saved region selection using a released workbook edit supported for that instance or the native editor. For a supported MCP replacement, read the copy's available catalog content resource, validate with the current workbook authoring skill, and pass the **copy's** ID to `oracle_analytics-save_catalog_content`. Reopen the original to confirm its default and totals. [Oracle workbook save modes](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/save-catalog-content.html) · [Oracle regional workbook example](https://blogs.oracle.com/analytics/automating-oracle-analytics-workbook-creation-and-organization-with-mcp)
4. **Verify the saved copy as a consumer.** Open the copy from the destination in its author-defined Original State where available. Reconcile its opening totals, change a filter, and spot-check a drill or detail view. Verify catalog access and row restrictions with the intended role if they are part of the task. A saved region selection controls the opening scope. Enforce regional access in the dataset or semantic model. [Workbook filter personalization](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/filter-personalizations-consumers.html) · [Dataset role-based filters](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/role-based-filters.html)

For a requested snapshot, `oracle_analytics-export_workbook` renders PNG or PDF when the live endpoint exposes the tool and the identity can export the workbook. Oracle documents **Schedule Workbooks** for MCP exports by authors and consumers. Inspect the rendered output for layout and labels. Use the consumer view to test interaction. [Oracle workbook export](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/workbook-export.html) · [MCP permissions](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/permissions-data-catalog-mcp-tools.html)

### Synthetic workbook copy example

Build **Sales Pipeline Template** on the [synthetic opportunities data](../examples/sales-pipeline/opportunities.csv), with Open and USD selected and Sales Region at All. Copy it to **Sales Pipeline North** in an approved sandbox folder. Set Sales Region to North in the copy and save.

| View or action | Expected open USD pipeline |
| --- | ---: |
| Template reopened at All | $369,000 |
| Copy reopened at its North default | $195,000 |
| Copy filtered to South in consumer view | $174,000 |

Within North, check that Atlas contributes $100,000 across two distinct opportunities. Restore the copy's saved North view after the interaction check. Find the expected ranks in the [synthetic results](../examples/sales-pipeline/expected.json).

## Reuse a calculation across workbooks

Keep a one-workbook expression in **My Calculations**. Use **Shared Objects** to reuse a supported expression across workbooks on the same dataset or subject area. For a measure intended for governed queries or Agents, model it in the dataset or semantic model and verify availability in the intended query surface, index, and Agent. Check the deployed MCP inventory for a relevant write tool. Oracle documents shared calculation authoring in the workbook editor. [Oracle shared calculations](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/shared-calculations.html) · [Agent field inclusion](data-agents.md#index-and-activate-fields)

1. **Define the measure.** Record grain, units, aggregation, eligible rows, null or zero behavior, and filter scope. Test the expression in one workbook before sharing it. Oracle excludes Group Calculations and Time Series Calculations from sharing through this folder. [Oracle calculation guidance](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/tips-using-calculations.html)
2. **Create or share it.** In the workbook's Data pane, use **Shared Objects → Create Calculation**, or drag a compatible item from **My Calculations** into **Shared Objects**. Validate and save the calculation. A calculation created directly in Shared Objects still needs to be added to a visualization before the current workbook uses it. Authoring requires dataset Read-Write or subject area Write access. Reuse requires read access. [Create a shared calculation](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/create-shared-calculation.html) · [Shared calculation permissions](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/shared-calculations.html)
3. **Reuse and verify it.** Open another workbook on the same source, drag the calculation from **Shared Objects** into a visualization, and compare both workbooks at the same scope and grain. For a definition change, inspect affected workbooks before editing. Oracle applies the change to every workbook using the shared calculation. After **Save Shared Objects**, reopen representative dependents and rerun the baseline. [Use a shared calculation](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/use-shared-calculation.html) · [Modify a shared calculation](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/modify-shared-calculation.html)

### Synthetic shared pipeline measure example

Create **Open Pipeline USD** using the synthetic dataset in **Sales Pipeline Overview** and reuse it in **Team Pipeline Review**. Use `pipeline_amount` as a summed measure and include only rows where `pipeline_state` is Open and `currency` is USD. A supported approach is the OAC `FILTER(measure USING condition)` calculation with references inserted from the target data pane. Keep Sales Region available as a workbook filter. [Oracle FILTER syntax](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/display-functions.html)

Under matched filters, both workbooks should show **$195,000 in North**, **$174,000 in South**, and **$0 in Central**, where an eligible opportunity has a zero amount. Compare the same regions with the [offline baseline](../examples/sales-pipeline/README.md#run-the-offline-demo). If you add a share on top of the amount, verify that its denominator includes every eligible team before the display's Top N.

## Verify an existing dataset binding

For an [in-place dataset edit](datasets.md#clean-up-and-order-an-existing-dataset), compare the saved workbook identity and dataset binding before and after. Open the same workbook and refresh its results. Check the Data pane in Edit for the expected fields and order. Then exercise the saved report in View. If a pane still shows the prior schema, reopen the workbook and check again. Preserve the existing binding throughout the test. [Oracle workbook dataset management](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/manage-datasets-within-workbook.html) · [Oracle workbook refresh behavior](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/refreshing-workbooks-data.html)

Check each affected canvas and apply the relevant filters. Compare affected measures with the baseline. If the change touches a drill path or a geographic visualization, verify that behavior as well. A completed query can still display an error. Open error details and compare the same scope before and after. If an unfiltered query reaches a configured row limit, verify a bounded slice with equivalent filters and report the unfiltered result separately. Restore the original filter state when done. [Oracle database query limits](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acmdg/limit-number-rows-database-query.html)

## Consumer acceptance

- Reopen the verified saved path and confirm canvas names, layout, units, captions, and available data.
- Exercise each relevant workbook, canvas, or visualization filter. Confirm pinned filters and intended interactions across canvases. Restore the test selection when done.
- If the workbook supports drilling, test a representative path and compare totals at both grains.
- If the report uses tooltips, verify their fields and units. If it uses a map, check a matched location and its measure.
- Compare the intended default scope and a representative filtered case with an independent query when a filter is available. Test All if the workbook supports it. If the report displays shares, verify the denominator defined for that measure. The [ranking fixture](../examples/sales-pipeline/README.md) illustrates share of the full eligible total alongside Top N.
- For a linked Assistant, exercise [filter mapping acceptance](data-agents.md#acceptance-tests) separately from visualization behavior.

[Filter scopes](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/filter-scopes.html) · [Top/Bottom N filters](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/create-top-bottom-n-filter.html) · [Workbook developer performance tools](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/developer-options.html)
