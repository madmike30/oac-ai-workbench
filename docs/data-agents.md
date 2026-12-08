# Configure a workbook Data Agent

A native OAC Data Agent uses a selected dataset or subject area. A workbook Assistant runs inside OAC. To query a saved Agent from an external client, follow [Run a saved Agent from Codex](#run-a-saved-agent-from-codex). Deep Insights has its own authoring workflow and prerequisites. [Data Agents](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/data-agents.html) · [Create an Agent](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/create-oracle-analytics-ai-agent.html)

## Index and activate fields

1. Open **Dataset Inspect → Search** and enable Assistants. In Scope, choose field names for discovery and values for dimensions that consumers need to find or filter, within the approved exposure scope. Review Sensitive Data settings.
2. In **AI Descriptions**, record business meanings, valid categories, units, and aggregation rules. Use synonyms for alternate vocabulary.
3. Save, run the index, and check its completion. Reopen the Agent and verify the expected columns under **Use In Agent** on its source tab.
4. After saving a rename, check source metadata, index scope, AI Descriptions, and Agent inclusion under the new field name. Previously authored AI descriptions can be missing after a rename. Restore only missing entries, rebuild the index, and confirm completion and readback. Ask for the renamed field in isolation before testing a compound question.

[Index a dataset](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/index-dataset.html) · [AI Descriptions](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/add-ai-descriptions-dataset.html) · [Agent source configuration](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/data-sources-used-oracle-analytics-ai-agent.html)

## Define question behavior

Use [the instruction template](../examples/agent-instructions.md). State the intended default scope, filters received from the workbook, and filters the consumer explicitly requests. Preserve governed restrictions and intended defaults. Apply mapped workbook selections and requested filters without adding unrelated restrictions. A welcome message example does not establish a default filter.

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
- If the Agent inherits a workbook filter, select a mapped value only in the workbook and ask a question that omits that value. Use an attribute and measure that the Agent actually exposes. In the synthetic example, the mapped filter is Sales Region.
- Inspect effective filters when available. Check that governed restrictions and saved defaults still apply and that the Agent adds only filters called for by the intended scope. Compare results with an independent baseline. A second selection with a different expected result can help isolate a mapping problem.
- Record response readiness, correctness, and completeness separately. Verify order, amounts, counts, or shares when the question asks for them. If the Agent includes explanatory prose, verify its claims against the returned data.
- Restore test selections. Record question, applied scope, query baseline, and unresolved discrepancies. Keep live receipts out of public artifacts.

The [synthetic walkthrough](../examples/sales-pipeline/README.md) has cases for All, two sales regions, and a zero pipeline denominator.

## Verify an Agent after a dataset edit

- Confirm that the saved Agent still points to the same dataset and that its expected fields, index settings and any filter mappings are present. Inspect the saved field metadata if a visible name has a new underlying definition.
- Use a fresh conversation to run the same scoped total before and after the edit. Compare effective filters, displayed values, and prose with an independent governed query. Include a ranking or share-of-total question when the workbook relies on that calculation. An Agent returning a response only establishes readiness.
- Use the live MCP invocation tool when the target is eligible. Otherwise use the saved Agent in OAC. For workbook-inherited filters, test in the workbook and change the filter there without repeating the value in the question. A standalone prompt with an explicit filter exercises a different path. [Oracle workbook filter mappings](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/attach-ai-agent-configure-filter-mappings-workbook.html)

## Run a saved Agent from Codex

1. **Check the saved Agent.** Confirm its source, test a simple total in OAC Preview, and use an Agent that is certified for MCP. Certification requires the relevant author permission. Invocation uses the signed-in user's Agent and data access. Oracle documents the Agents MCP tools as Limited Availability, so check that your deployment exposes them. [Create and certify an Agent](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/create-oracle-analytics-ai-agent.html) · [Oracle Agents MCP tools](https://community.oracle.com/products/oracleanalytics/discussion/30256/oracle-analytics-agents-mcp-tools-la)
2. **Configure the Agents endpoint.** In OAC, use **Copy MCP URL** from the saved Agent or its folder. For instance-level discovery, copy the Agents URL from **Profile → MCP**. Choose the narrowest scope that meets the task. Keep the complete `/api/mcp/agents` path and any scope identifier when configuring the Oracle bridge. Use the routing syntax in the bridge's bundled README. [Agents endpoint scopes](https://community.oracle.com/products/oracleanalytics/discussion/30256/oracle-analytics-agents-mcp-tools-la) · [Oracle bridge setup](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/connect-using-oac-mcp-connect.html)

   This Codex entry launches a local bridge configuration that you have already prepared for the copied Agents URL. The paths are placeholders. Use the bridge's interactive sign-in flow.

   ```toml
   [mcp_servers.oac_agents]
   enabled = true
   command = "node"
   args = ["/absolute/path/to/oac-mcp-connect.js", "--config", "/absolute/path/to/agents-connector.json"]
   ```

3. **Verify the tools and target.** Reload Codex and inspect the tools for `oac_agents`. On a scope that exposes `oracle_analytics-find_matching_agents`, use it to resolve the intended saved Agent by name and purpose. On an Agent-specific endpoint, confirm the target from the URL you copied and use the tools exposed at that scope. If no invocation tool appears, check endpoint routing, deployment availability, certification, and permissions. [Oracle Agents tool list](https://community.oracle.com/products/oracleanalytics/discussion/30256/oracle-analytics-agents-mcp-tools-la) · [MCP connection troubleshooting](mcp.md#troubleshooting)
4. **Invoke and verify.** Submit the question through `oracle_analytics-invoke_agent` using the live schema. Include the region and any other required scope in the question. If the result is pending and the endpoint exposes `oracle_analytics-get_agent_invocation_status`, check the same invocation using its returned reference until it completes or reports an error. Compare the completed result and any explanation with an independent baseline. This tests external execution. Use the [workbook acceptance tests](#acceptance-tests) to verify filter inheritance in the embedded Assistant. [Oracle Agents invocation and responses](https://community.oracle.com/products/oracleanalytics/discussion/30256/oracle-analytics-agents-mcp-tools-la)

### Synthetic Codex question

Use a certified Data Agent backed by the indexed [synthetic sales pipeline data](../examples/sales-pipeline/README.md). Give it a description that identifies its sales pipeline scope so it can be found in a folder or instance search.

> Use the saved **Sales Pipeline Data Agent** through the `oac_agents` MCP connection. What is the total open pipeline in USD for the North sales region? Return the Agent's result and the scope it used.

The expected amount is **$195,000**, across **6 open USD opportunities**. Repeat with South to check scope selection. The expected amount there is **$174,000** across **4 open USD opportunities**. Use the [synthetic baseline](../examples/sales-pipeline/expected.json) and the source rows to verify the amounts and counts. Missing, pending, or inconsistent results should be reported as such.
