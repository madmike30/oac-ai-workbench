# Working in this repository

Use English for repository content. Keep the toolkit portable across Oracle Analytics Cloud tenants and AI clients.

- Start with [README.md](README.md). Load the smallest relevant skill under `.agents/skills/`.
- For OAC workflow tasks, follow the guide section linked from the selected skill. Use its Oracle blog link for a worked example and check exact steps and availability against the linked product documentation and live tool inventory.
- Keep all tracked examples synthetic. Use `https://analytics.example.com` for a placeholder, and keep real endpoints, credentials, tenant IDs, customer records, workbook exports, logs, and screenshots outside the repository.
- Preserve the separation between an external MCP client and the Data Agent embedded in a workbook. Treat live tool discovery as the authority for what the current connection can do.
- For an offline check, run the [sales pipeline demo](examples/sales-pipeline/README.md#run-the-offline-demo) before the regression suite. It uses only the synthetic fixtures.
- When validating a live operation, check the saved artifact and then the consumer outcome. For Agent questions, compare the generated filters, table, and prose separately.
- Run `node --test` and `git diff --check` before committing. Update [CHANGELOG.md](CHANGELOG.md) for behavior or workflow changes. Capture durable, sanitized failures in [docs/lessons-learned.md](docs/lessons-learned.md).
