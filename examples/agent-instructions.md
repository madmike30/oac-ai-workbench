# Sales pipeline supplemental instructions

Adapt the source, fields, and defaults to the governed dataset. Verify the saved instructions and actual behavior independently.

```text
Use the approved data source and respond in the question's language.

Keep intentionally saved Agent filters and current mapped workbook selections. Add a filter when the question requests that scope or explicitly asks to retain an earlier restriction. Leave other dimensions at All. Do not infer an account, team, stage, or date filter from an example or previous answer. If the workbook supplies a sales region, apply it. For the synthetic example, the reporting currency is USD and open pipeline includes only opportunities whose pipeline state is Open.

Group opportunities by sales team. Rank the teams by summed open pipeline amount in the reporting currency. Count distinct opportunity IDs for each team. Compute each team's pipeline share by dividing its open pipeline amount by open pipeline amount across all eligible teams with the same filters, before applying Top N. Express share as a percentage. Report unavailable when total open pipeline is zero.

Return a ranked table with currency and percentage labels. State the applied scope and denominator when available. If you repeat a number in prose, copy the value and measure label from the table. Treat open pipeline as an opportunity value, with booked revenue and weighted forecast as separate measures. If no rows match, report that outcome for the applied scope.
```
