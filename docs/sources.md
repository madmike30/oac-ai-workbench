# Sources and upstream projects

This toolkit contains original integration guidance. Check Oracle's release documentation and the live tool inventory for feature availability.

## Primary sources

- Oracle Developer's Guide for OAC. See the current MCP overview, tool inventory, and session rules. [MCP overview](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/access-oracle-analytics-cloud-mcp-server.html) · [Tool inventory](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/available-oracle-analytics-cloud-mcp-tools.html)
- Oracle workbook and Agent documentation. The individual guides cite the relevant authoring, indexing, and binding procedures. [Visualizing data in OAC](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/)
- Agent Skills provides the skill format. Use the client documentation for local installation and MCP configuration. [Agent Skills spec](https://agentskills.io/specification) · [Codex skills](https://developers.openai.com/codex/skills) · [Codex MCP](https://developers.openai.com/codex/mcp)
- Oracle's workbook automation example shows catalog and workbook operations through MCP. [Oracle Analytics blog](https://blogs.oracle.com/analytics/automating-oracle-analytics-workbook-creation-and-organization-with-mcp)

## Upstream repositories

| Repository | When to use it |
| --- | --- |
| [Oracle AIDP samples and Workbook Authoring](https://github.com/oracle-samples/oracle-aidp-samples/blob/main/ai/skills/analytics/workbook-authoring/SKILL.md) | Template-first workbook JSON, supported edits, and release compatibility checks. Install separately using the upstream documentation. [UPL 1.0](https://github.com/oracle-samples/oracle-aidp-samples/blob/main/LICENSE.txt) |
| [Oracle Skills](https://github.com/oracle/skills) | Broader OCI and Oracle Database guidance beyond OAC. [License](https://github.com/oracle/skills/blob/main/LICENSE.txt) |
| [Oracle MCP](https://github.com/oracle/mcp) | Oracle's open-source MCP servers and implementation patterns. Use OAC product documentation for its Oracle-hosted MCP endpoint. |
| [Agent Skills reference project](https://github.com/agentskills/agentskills) | Format, reference tooling, and examples. |

Upstream packages are linked and licensed separately.
