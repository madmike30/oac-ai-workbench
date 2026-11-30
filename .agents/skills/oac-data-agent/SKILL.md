---
name: oac-data-agent
description: Configure, invoke, or evaluate an Oracle Analytics Cloud Data Agent. Use for indexing, supplemental instructions, embedded workbook filters, external invocation of a saved Agent from Codex through MCP, and answer verification.
---

# Configure and verify a Data Agent

In the toolkit checkout, use the [Agent instructions walkthrough](../../../docs/data-agents.md#define-question-behavior) and choose the [workbook filter binding](../../../docs/data-agents.md#bind-the-workbook-selection) or [external Codex invocation](../../../docs/data-agents.md#run-a-saved-agent-from-codex) workflow. [Oracle filter binding](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/configure-ai-agent-use-workbook-filter-values.html) · [Oracle Agents MCP tools](https://community.oracle.com/products/oracleanalytics/discussion/30256/oracle-analytics-agents-mcp-tools-la)

1. Verify the completed source index and enabled Agent fields. After renames and additions, check both before debugging the question wording.
2. Define measure semantics in source descriptions. Put behavior in supplemental instructions. Distinguish saved Agent filters, live workbook selections, and explicit question filters.
3. In a workbook, bind the Agent filter and map it to a workbook parameter. Inclusion and exclusion have separate bindings. Select the region only in the workbook and check the same question against independent results for two scopes.
4. In Codex, verify certification, endpoint scope, and the live Agents MCP tools. Invoke the intended saved Agent with an explicit region in the question. If the response is pending, check the status of that invocation. Validate the returned values against a known aggregate.
5. Reconcile the result data and prose separately. Prompt guidance is not a hard enforcement mechanism.

Report the execution surface, applied scope, and result and explanation checks.
