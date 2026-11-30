---
name: oac-data-agent
description: Configure or evaluate an Oracle Analytics Cloud Data Agent with an indexed dataset, supplemental instructions, and workbook filter bindings. Use for natural-language analytics, unexpected filters, incorrect summaries, and Agent regressions.
---

# Configure and verify a Data Agent

Use [Oracle filter binding](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/configure-ai-agent-use-workbook-filter-values.html) for the configuration path. In the toolkit checkout, open the [Agent instructions walkthrough](../../../docs/data-agents.md#define-question-behavior) and the [workbook filter binding example](../../../docs/data-agents.md#bind-the-workbook-selection).

1. Verify the completed source index and enabled Agent fields. After renames and additions, check both before debugging the question wording.
2. Define measure semantics in source descriptions. Put behavior in supplemental instructions. Distinguish saved Agent filters, live workbook selections, and explicit question filters.
3. Bind matching filters on the Agent and workbook, map the workbook parameter to the Agent, and save. Inclusion and exclusion have separate bindings.
4. Ask the original natural question with the test sales region or other dimension selected only in the workbook filter. Compare resulting filters and rows against an independent baseline. Change the scope to one that produces a different expected result when useful.
5. Reconcile prose with the rendered data. Prompt guidance is not a hard enforcement mechanism.

Report table, filter context, and generated explanation outcomes independently. Use the external Agents MCP endpoint only when external invocation is needed.
