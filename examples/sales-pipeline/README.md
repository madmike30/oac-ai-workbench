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

## Rehearse an in-place dataset cleanup

Use the workbook and Agent from the example in an approved sandbox. For a database-backed trial, load the same synthetic CSV into an example table named `EXAMPLE_OPPORTUNITIES`. You can add a synthetic ingestion key and an empty notes field to rehearse removing unused columns. Bind a workbook copy to a dataset copy and verify that binding before editing the dataset.

```sql
SELECT
    currency,
    opportunity_id,
    opportunity_stage,
    pipeline_state,
    sales_region,
    sales_team,
    pipeline_amount
FROM example_opportunities
```

This projection orders the dimensions by business label with **Pipeline Amount** at the end. Keep **Opportunity ID** available for the workbook's distinct opportunity count, and keep **Pipeline Amount** as a sum. Apply the existing Open and USD restrictions at the same layer as before. For a geography check, an extended sandbox fixture can add an approved country name and an ISO3 enrichment. Compare both a recognized country such as Canada → CAN and an unmatched value before and after. The CSV itself has no country field.

After saving the paired dataset in place, reopen the same workbook and confirm its field list, region filter, and table. With **North** selected, expect **$195,000** across **6 open opportunities**, with Atlas first at **51.28%** of the full North pipeline. Repeat with **South** for a different expected answer. Run the same scoped total in the saved Agent before and after, and test the workbook-embedded question separately if the Agent inherits the region there. The [offline demo](#run-the-offline-demo) confirms synthetic results without any OAC access. It cannot verify a live catalog binding, visualization, or Agent call.

## Compare a live result locally

Use a case such as `north` from [expected.json](expected.json) as a schema example. Replace its values with the observations from the Agent. Record the effective filters after verifying inherited context, preserve row order, and use `null` for an unavailable share. Omit `totalPipeline` if the response does not expose the denominator.

```sh
node scripts/check-agent-result.mjs north /absolute/path/to/observed-result.json
```

The verifier checks the receipt's question, filters, rank order, and numbers. For a separate prose check, add claims such as `{"salesTeam":"Atlas","measure":"pipelineSharePct","value":51.3,"decimals":1}` to `proseClaims`. The supported measures are `pipelineAmount`, `opportunityCount`, and `pipelineSharePct`. Keep live receipts outside the public repository.
