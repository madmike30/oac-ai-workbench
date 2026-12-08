# Working in this repository

Use English for repository content. Keep the toolkit portable across Oracle Analytics Cloud tenants and AI clients.

- Pick the skill for the current step under `.agents/skills/` and start with its linked guide section. Use the [README skill index](README.md#skills) when the route is unclear. Open further sections or Oracle examples when they answer a question about the current step.
- Keep all tracked examples synthetic. Use `https://analytics.example.com` for a placeholder, and keep real endpoints, credentials, tenant IDs, customer records, workbook exports, logs, and screenshots outside the repository.
- Preserve the separation between an external MCP client and the Data Agent embedded in a workbook. Treat live tool discovery as the authority for what the current connection can do.
- For an offline check, run the [sales pipeline demo](examples/sales-pipeline/README.md#run-the-offline-demo) before the regression suite. It uses only the synthetic fixtures.
- When validating a live operation, check the saved artifact and then the consumer outcome. For Agent questions, compare effective scope, returned values, and any explanatory prose separately.
- Run `node --test` and `git diff --check` before committing. Update [CHANGELOG.md](CHANGELOG.md) for behavior or workflow changes. Capture durable, sanitized failures in [docs/lessons-learned.md](docs/lessons-learned.md).
