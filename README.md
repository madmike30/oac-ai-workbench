# OAC AI Workbench

> **Independent community project.** OAC AI Workbench has no affiliation with Oracle Corporation.<br> Oracle Corporation provides no endorsement or support for this project.

Reusable Agent Skills, Model Context Protocol (MCP) setup examples, and verification recipes for Oracle Analytics Cloud (OAC).<br>
Use the same workflow to connect an external AI client, model a dataset, build a workbook, and evaluate an embedded OAC Data Agent.

The examples use fabricated data and a reserved example domain.

## Start here

1. Clone or download this repository. Open it as a Codex workspace to discover the skills in `.agents/skills/`. For another Agent Skills host, import the individual skill folders through its documented installation mechanism. Keep their directory names. Keep a checkout available if you want the companion examples and guides.
2. For live work, [enable Developer Options in your OAC profile](docs/mcp.md#enable-developer-options) to reveal the MCP tab. Follow the [MCP setup guide](docs/mcp.md) and merge the example matching your client into its local config. You can start with catalog discovery and metadata only.
3. For an offline example, run `node scripts/check-agent-result.mjs --demo` with Node.js 22 or newer. It ranks sales teams from a synthetic opportunity file without OAC or credentials. Run `node --test` for the regression checks.
4. To try the complete workflow in a sandbox, import the [synthetic opportunities CSV](examples/sales-pipeline/opportunities.csv), follow the [sales pipeline walkthrough](examples/sales-pipeline/README.md), and compare an actual Agent response with the expected results.

## Skills

| Skill | Use it to |
| --- | --- |
| [oac-browser-authoring](.agents/skills/oac-browser-authoring/SKILL.md) | Capture business requirements and use the native editors or consumer view when a step needs the browser. |
| [oac-catalog](.agents/skills/oac-catalog/SKILL.md) | Inventory folders, copy or move catalog items, and verify authorized catalog changes. |
| [oac-connect](.agents/skills/oac-connect/SKILL.md) | Set up and diagnose the connector, identify the endpoint, and inventory available tools. |
| [oac-dataset](.agents/skills/oac-dataset/SKILL.md) | Select a source, create a dataset through MCP where available, and verify the saved definition, grain, and totals. |
| [oac-query-verify](.agents/skills/oac-query-verify/SKILL.md) | Query governed data and independently verify rankings, denominators, and scoped results. |
| [oac-workbook](.agents/skills/oac-workbook/SKILL.md) | Copy workbooks through MCP, reuse shared calculations, and verify visualizations, filters, and drill behavior. |
| [oac-data-agent](.agents/skills/oac-data-agent/SKILL.md) | Index fields, write instructions, bind workbook filters, invoke a saved Agent from Codex, and verify its answers. |

### Example request for an AI client

> Use the OAC workbook and query verification skills. Build or update an open sales pipeline ranking in the approved sandbox folder. Show each team's pipeline amount, opportunity count, and share of all eligible pipeline. Verify the results against an independent query.

You can use the guides directly without an AI client. Start with [datasets](docs/datasets.md), [workbooks](docs/workbooks.md), or [Data Agents](docs/data-agents.md). The [lessons learned](docs/lessons-learned.md) document recurring failure modes and the checks that catch them. [Sources and upstream projects](docs/sources.md) covers product documentation, [Oracle Analytics blog posts](docs/sources.md#oracle-analytics-blog), Agent Skills, and upstream workbook authoring.

## Scope and support

The connector and Oracle Analytics service come from Oracle. Tools and supported write operations depend on the endpoint, release, permissions, and bridge version. The repository does not bundle proprietary connectors, runtime schemas, tenant exports, or private logs. The offline tests validate the public artifacts. Live acceptance requires an authorized OAC sandbox and the [workbook and Agent checks](docs/data-agents.md#acceptance-tests).

[MIT license](LICENSE).
