# Sources and upstream projects

This toolkit contains original integration guidance. Check Oracle's release documentation and the live tool inventory for feature availability.

## Primary sources

- Oracle Developer's Guide for OAC. See the current MCP overview, tool inventory, and session rules. [MCP overview](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/access-oracle-analytics-cloud-mcp-server.html) · [Tool inventory](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/available-oracle-analytics-cloud-mcp-tools.html)
- Oracle workbook and Agent documentation. The individual guides cite the relevant authoring, indexing, and binding procedures. [Visualizing data in OAC](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/)
- Agent Skills provides the skill format. Use the client documentation for local installation and MCP configuration. [Agent Skills spec](https://agentskills.io/specification) · [Codex skills](https://developers.openai.com/codex/skills) · [Codex MCP](https://developers.openai.com/codex/mcp)

## Oracle Analytics blog

Use these articles for examples and release context. Follow the product documentation above for setup, permissions, and supported operations on your release.

- **MCP and workbook automation.** Walks through connecting Codex and creating regional workbook copies in catalog folders. The permissions section is useful when planning how to verify catalog changes. [Automating Oracle Analytics Workbook Creation and Organization with MCP](https://blogs.oracle.com/analytics/automating-oracle-analytics-workbook-creation-and-organization-with-mcp)
- **Dataset descriptions.** Shows how to draft, refine, and save a dataset-level description in the Inspector to improve discovery. [Oracle Analytics AI Assistant for Dataset Descriptions](https://blogs.oracle.com/analytics/oracle-analytics-ai-assistant-for-dataset-descriptions)
- **Data Agent authoring.** Shows source indexing, synonyms, supplemental instructions, and example prompts in a single workflow. [Create and Configure Oracle Analytics Cloud AI Agents](https://blogs.oracle.com/analytics/create-and-configure-oracle-analytics-cloud-ai-agents)
- **Workbook filter context.** The May 2026 release post introduces binding Agent filters to workbook parameters, including inclusion and exclusion. [Explore the Oracle Analytics May 2026 Update](https://blogs.oracle.com/analytics/oracle-analytics-may-2026-update)
- **Visualization tooltips.** The January 2025 release post illustrates custom tooltips for maps and layered charts, including parameter values. [Oracle Analytics Cloud January 2025 Update](https://blogs.oracle.com/analytics/oac-jan-2025-update)

## Upstream repositories

| Repository | When to use it |
| --- | --- |
| [Oracle AIDP samples and Workbook Authoring](https://github.com/oracle-samples/oracle-aidp-samples/blob/main/ai/skills/analytics/workbook-authoring/SKILL.md) | Template-first workbook JSON, supported edits, and release compatibility checks. Install separately using the upstream documentation. [UPL 1.0](https://github.com/oracle-samples/oracle-aidp-samples/blob/main/LICENSE.txt) |
| [Oracle Skills](https://github.com/oracle/skills) | Broader OCI and Oracle Database guidance beyond OAC. [License](https://github.com/oracle/skills/blob/main/LICENSE.txt) |
| [Oracle MCP](https://github.com/oracle/mcp) | Oracle's open-source MCP servers and implementation patterns. Use OAC product documentation for its Oracle-hosted MCP endpoint. |
| [Agent Skills reference project](https://github.com/agentskills/agentskills) | Format, reference tooling, and examples. |

Upstream packages are linked and licensed separately.
