# Configure a workbook Data Agent

A native OAC Data Agent uses a selected dataset or subject area. A workbook Assistant runs inside OAC. External invocation of a saved Agent uses the separate [Agents MCP surface](mcp.md#endpoint-and-tool-discovery). Deep Insights has its own authoring workflow and prerequisites. [Data Agents](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/data-agents.html) · [Create an Agent](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/create-oracle-analytics-ai-agent.html)

## Index and activate fields

1. Open **Dataset Inspect → Search** and enable Assistants. In Scope, choose field names for discovery and values for dimensions that consumers need to find or filter, within the approved exposure scope. Review Sensitive Data settings.
2. In **AI Descriptions**, record business meanings, valid categories, units, and aggregation rules. Use synonyms for alternate vocabulary.
3. Save, run the index, and check its completion. Reopen the Agent and verify the expected columns under **Use In Agent** on its source tab.
4. After renaming a field, check its source metadata, index scope, and Agent inclusion separately. Ask for the renamed field in isolation before diagnosing a more complex question.

[Index a dataset](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/index-dataset.html) · [AI Descriptions](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/add-ai-descriptions-dataset.html) · [Agent source configuration](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/data-sources-used-oracle-analytics-ai-agent.html)

## Define question behavior

Use [the instruction template](../examples/agent-instructions.md). State the intended default scope, filters received from the workbook, and filters the consumer explicitly requests. Keep unrelated customers, statuses, or date ranges at All. A welcome message example does not establish a default filter.

Use Oracle's Agent walkthrough to see how synonyms and supplemental business rules work together. Check the example against the governed fields and definitions in your own dataset before adapting it. [Data Agent walkthrough](https://blogs.oracle.com/analytics/create-and-configure-oracle-analytics-cloud-ai-agents)

Author-saved Agent filters apply to all questions. Consumers cannot override them. Create those filters when a fixed scope is part of the Agent's purpose. Supplemental instructions guide query generation. Access control and runtime verification remain separate. [Agent filters](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/data-sources-used-oracle-analytics-ai-agent.html) · [Supplemental instructions](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/supplemental-instructions-oracle-analytics-ai-agent.html)

## Bind the workbook selection

1. On the Agent's Dataset tab, add the target attribute to the filter bar. Open the filter's context menu, enable **Bind to Parameter**, and save.
2. Add the matching list filter to the workbook. Create a Text parameter with **Allow Multi Select** and **Available Values → Column** set to that attribute. Bind the workbook filter selections to the parameter using **Bind to Parameter**.
3. In workbook **Preview → Configure Presentation → Workbook Assistant → Agents**, find or attach the saved Agent. Open **Show Agent Options → Filter Mappings** and map its **List** input to the workbook parameter. Save the mapping and workbook.
4. Reopen as a consumer. If the workflow needs exclusions, add and verify the distinct exclusion binding. A List binding carries included values.

In the May 2026 release post, see **Bind AI Agent filters to workbook parameters** to understand how selections reach the Agent. Verify inclusion and exclusion in the acceptance tests below. [Workbook filter example](https://blogs.oracle.com/analytics/oracle-analytics-may-2026-update)

[Agent filter setup](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/configure-ai-agent-use-workbook-filter-values.html) · [Workbook parameter](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/prepare-workbook-ai-agent-filter-binding.html) · [Attach and map](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/attach-ai-agent-configure-filter-mappings-workbook.html) · [Exclusion mapping](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/exclude-filter-values-from-ai-agent-responses.html)

## Acceptance tests

- Compute a baseline independently using the same governed data, currency, and scope. Start with a fresh view or conversation if previous messages could influence the result.
- Select a sales region only in the workbook filter. Ask a natural question that omits the selected region and lets the Agent inherit it. Compare rendered ranks, amounts, and percentages with the baseline.
- Inspect the displayed result filters when available. Reconcile inherited filters through independent totals or a second scope with a different expected answer. Verify that account, team, stage, and date filters stay at All when unspecified.
- Compare the generated explanation separately. A prose claim that changes or mislabels a value is a failure of that surface even if the table matches. Prompt changes alone do not prove the explanation will stay correct.
- Restore test selections. Record question, applied scope, query baseline, and unresolved discrepancies. Keep live receipts out of public artifacts.

The [synthetic walkthrough](../examples/sales-pipeline/README.md) has cases for All, two sales regions, and a zero pipeline denominator.
