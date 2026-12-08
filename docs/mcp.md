# Connect an external AI client

Oracle Analytics Cloud (OAC) exposes a data and catalog MCP surface and a separate surface for saved OAC Agents. An external AI client can use either surface when the deployment and identity permit it. A workbook's native Assistant is configured inside OAC. It does not need this external client configuration.

## Enable Developer Options

1. On the Oracle Analytics Cloud home page, open the user menu at the top right and choose **Profile**.
2. In **My Profile → Advanced**, turn on **Enable Developer Options** and click **Save**.
3. Reopen **Profile** and look for **MCP** in the sidebar. Some releases label it **MCP Connect**. If the setting or tab is unavailable after saving, ask your OAC administrator to check your role and MCP availability for the instance.

[Oracle Developer Options](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/enable-oracle-analytics-developer-options.html) · [Oracle MCP connector setup](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/connect-using-oac-mcp-connect.html)

## Local connector

1. In **Profile → MCP**, go to the connector section and click **Download**. Unpack the ZIP and follow the README included with that version.
2. For Codex, merge [the TOML example](../config/codex.example.toml) into the appropriate local Codex config. For Claude Desktop, merge [the JSON example](../config/claude-desktop.example.json) into the app's local configuration. Use the actual absolute path to the downloaded script and the approved OAC HTTPS origin without a UI path. In TOML, use forward slashes or properly escaped backslashes on Windows.
3. For the interactive flow, omit a token file and `--headless`. Complete the browser sign-in on the Oracle identity page when requested. Reopen or reload the MCP client after changing config.

   For a worked example of adding the connector to Codex and completing browser sign-in, see Step 1 of Oracle's workbook automation article. [Codex connector walkthrough](https://blogs.oracle.com/analytics/automating-oracle-analytics-workbook-creation-and-organization-with-mcp)

4. List MCP tools in the client and run a bounded catalog search against a known readable folder or object. Verify that the result comes from the intended tenant. Follow with metadata discovery for one approved source.
5. For non-interactive operation, use the token and refresh flow supported by that connector release and your organization. Store credential material outside the repository. Browser login, token lifetimes, and refresh have separate limits. Reconnect through the supported flow when a session expires.

[Oracle connector setup](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/connect-using-oac-mcp-connect.html) · [Oracle token lifecycle](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/obtain-oauth-2_0-token-oracle-analytics-cloud.html) · [Codex MCP configuration](https://developers.openai.com/codex/mcp)

## Endpoint and tool discovery

| Goal | Endpoint family | Start with |
| --- | --- | --- |
| Discover catalog assets, inspect models, or query data | `/api/mcp` | Search, describe, and a bounded aggregate query |
| Organize catalog items or review a change | `/api/mcp` | [Resolve the items and verify the catalog operation](catalog.md#plan-and-verify-a-catalog-change) |
| Discover or invoke a saved Data or Research Agent externally | `/api/mcp/agents` | [Configure the scoped endpoint and invoke a saved Agent from Codex](data-agents.md#run-a-saved-agent-from-codex) |
| Ask a workbook's embedded Assistant | OAC workbook consumer UI | A question under a mapped workbook filter |

For direct HTTP, follow Oracle's OAuth flow using the approved client identity. Negotiate the protocol version, initialize, send the initialized notification, and retain the returned session ID for subsequent requests as documented. Use a scope-specific Agents endpoint when appropriate. For an Agents route through the local bridge, use the bundle's routing configuration and then verify `tools/list`. Agent visibility in external MCP can require certification and permissions.

[Oracle MCP overview](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/access-oracle-analytics-cloud-mcp-server.html) · [Direct OAuth](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/connect-directly-using-oauth-2_0.html) · [HTTP session initialization](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/http-session-initialization.html) · [Agent creation and certification](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/create-oracle-analytics-ai-agent.html)

Examples of documented raw data/catalog names are `oracle_analytics-search_catalog`, `oracle_analytics-describe_data`, `oracle_analytics-execute_oac_ansi_sql`, and `oracle_analytics-execute_logical_sql`. Some clients normalize hyphens to underscores. Use the live schema to identify available operations, target fields, and approval requirements. Product documentation and an installed bridge can describe different release surfaces.

Use catalog search to resolve exact IDs and paths. Prefer the standard analytical query tool when supported. Treat catalog writes as scoped actions. For dataset creation, Agent configuration, and other operations, choose a documented live tool when exposed and the supported OAC UI otherwise. Keep raw tool results with regulated or sensitive values out of public artifacts.

[Available tools](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/available-oracle-analytics-cloud-mcp-tools.html) · [Visible metadata](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/visible-mcp-tool-metadata.html) · [Oracle safety rules](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/safety-rules.html)

Use the [browser authoring guide](browser-authoring.md) for native authoring or consumer checks that need the UI. For example, a catalog search result for a data flow does not establish that a tool can create or edit that flow. Check the deployed write schema for the exact operation before switching surfaces.

## Troubleshooting

| Observed symptom | Meaningful check |
| --- | --- |
| Client is configured but tools never appear | Confirm the connector launches and initialization succeeds. Verify Node version, absolute path, and the connector's selected origin. |
| Tools appear, then calls fail after inactivity | Reauthenticate through the supported flow, open a new MCP session if necessary, and retry one read-only operation. |
| Agent tools or catalog tools are absent | Inspect the endpoint family and tool inventory. Check bridge version, permissions, and Agent visibility or certification where relevant. |
| Search misses a known item | Verify the configured tenant, readable folder, permissions, object type, and search scope. |
| Supported write times out | Re-read the exact destination before retrying. Compare state and object identity to distinguish a failed response from a committed write. |
