---
name: oac-connect
description: Connect an AI client to Oracle Analytics Cloud MCP, verify endpoint and tool availability, and diagnose authentication or session problems. Use for setup, reconnecting, and catalog connectivity checks.
---

# Connect to Oracle Analytics Cloud

Read the [Oracle connector setup](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/connect-using-oac-mcp-connect.html) when installing or diagnosing a connection. In the toolkit checkout, follow the [local connector steps and Codex sign-in example](../../../docs/mcp.md#local-connector). Identify the approved OAC origin, the client, and whether the work needs governed data/catalog tools or a saved OAC Agent endpoint.

1. For first-time setup, go to the OAC home page and choose **Profile → Advanced → Enable Developer Options → Save**. Reopen **Profile → MCP** to get the connector for a local stdio client. Use interactive browser authentication when a user is present and follow the downloaded README for release-specific flags and routing.
2. Confirm the connection using the client's MCP inventory. Check the endpoint family, then run a read-only catalog or agent discovery probe. A configured server entry alone does not prove connectivity.
3. Before a write, inspect the runtime tool schema and exact target. Tool exposure does not grant authorization for a mutation.
4. Diagnose authentication, MCP initialization, endpoint routing, permissions, and catalog search separately. After supported reauthentication, retry one read-only probe. Keep tokens and session headers out of transcripts and artifacts.

Report the endpoint family, observed tools, successful probe, or specific blocker. Continue with offline planning if it advances the request.
