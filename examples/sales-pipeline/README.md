# Verify a sales pipeline ranking

The synthetic CSV contains one row per sales opportunity. It includes open and closed deals, multiple currencies, several stages, and teams outside the displayed ranks.

## Run the offline demo

From the repository root, use Node.js 22 or newer to run:

```sh
node scripts/check-agent-result.mjs --demo
node --test
```

The demo reads the synthetic CSV, calculates a result for each scope, and compares the rows to the hand-checked [expected results](expected.json). It runs locally without making network calls or reading credentials. The first command exercises the example. The second checks the regressions and repository.

## Reproduce the workbook question

1. Import [opportunities.csv](opportunities.csv) into an authorized OAC sandbox as **Example Sales Pipeline**. Use `opportunity_id` as the distinct-count key, sum `pipeline_amount` within one currency, and treat region, team, stage, and pipeline state as dimensions.
2. Create a workbook with the example's USD and Open restrictions and a `sales_region` list filter. Build a table showing total pipeline amount, opportunity count, and pipeline share. If you add Top N, verify that it limits the display after the full denominator is calculated.
3. Configure a Data Agent on the same dataset and use the USD and Open restrictions. Index and activate the required fields. Apply the [Agent instructions](../agent-instructions.md) and [bind the workbook's region to the Agent](../../docs/data-agents.md#bind-the-workbook-selection).
4. Select **North** in the workbook filter and ask the question below. Repeat with **South** and with the region cleared. **Central** exercises the zero-denominator case. Use the same question each time.

> Which two sales teams have the largest open pipeline, how many open opportunities does each have, and what share of the total open pipeline does each represent?

| Workbook region | Full open pipeline (USD) | First team and share | Second team and share |
| --- | ---: | --- | --- |
| All | 369,000 | Atlas · 37.94% | Finch · 32.52% |
| North | 195,000 | Atlas · 51.28% | Beacon · 35.90% |
| South | 174,000 | Finch · 68.97% | Atlas · 22.99% |
| Central | 0 | Lake · unavailable | — |

In North, using only the displayed teams would give a denominator of USD 170,000. A surprise stage filter, inclusion of closed deals, or mixed currencies also changes the results.

## Compare a live result locally

Use a case such as `north` from [expected.json](expected.json) as a schema example. Replace its values with the observations from the Agent. Record the effective filters after verifying inherited context, preserve row order, and use `null` for an unavailable share. Omit `totalPipeline` if the response does not expose the denominator.

```sh
node scripts/check-agent-result.mjs north /absolute/path/to/observed-result.json
```

The verifier checks the receipt's question, filters, rank order, and numbers. For a separate prose check, add claims such as `{"salesTeam":"Atlas","measure":"pipelineSharePct","value":51.3,"decimals":1}` to `proseClaims`. The supported measures are `pipelineAmount`, `opportunityCount`, and `pipelineSharePct`. Keep live receipts outside the public repository.
