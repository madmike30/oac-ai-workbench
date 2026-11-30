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

## Consumer acceptance

- Reopen the verified saved path and confirm canvas names, layout, units, captions, and available data.
- Exercise each relevant workbook, canvas, or visualization filter. Confirm pinned filters and intended interactions across canvases. Restore the test selection when done.
- Drill one representative path from the starting grain to its most detailed allowed level. Spot-check totals on both sides.
- Hover a mark and title, verify the tooltip units and fields, and check a map feature and its count or measure.
- Compare an All state and a filtered case against a separate query. For shares, check the denominator before applying a visual Top N. Use the [ranking fixture](../examples/sales-pipeline/README.md) to expose that mistake.
- For a linked Assistant, exercise [filter mapping acceptance](data-agents.md#acceptance-tests) separately from visualization behavior.

[Filter scopes](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/filter-scopes.html) · [Top/Bottom N filters](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/create-top-bottom-n-filter.html) · [Workbook developer performance tools](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/developer-options.html)
