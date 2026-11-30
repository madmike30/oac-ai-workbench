# Test network ranking and workbook filter context

This synthetic CSV has one row per example usage entry. It includes several customers and statuses, multiple currencies, and groups outside the top ranks. Import it as a file dataset in your authorized sandbox.

## Reproduce the workbook question

1. Name the dataset **Example Network Usage**. Set `charge_amount`, `usage_mb`, and `sms_count` as additive measures. Treat `currency`, `usage_country`, and `usage_network_code` as dimensions. Use currency codes as separate scopes.
2. Create a workbook with an explicit USD restriction and a `usage_country` list filter. Create a ranked table or scatter using the measure definitions in the [Agent instructions](../agent-instructions.md). If implementing a Top-N view, verify the denominator independently.
3. Create a Data Agent using the same source and intentional USD restriction. Index and activate names and needed values. Configure the [workbook-to-Agent country binding](../../docs/data-agents.md#bind-the-workbook-selection).
4. Select **Canada** in the workbook filter. Ask the natural question below verbatim. Repeat with **Japan** and with the country cleared. The question intentionally contains no country. Germany exercises a zero denominator.

> Which two networks had the highest recorded charges, how many MB did each use, and what share of total MB was that?

| Workbook country | Total eligible MB | First network and MB share | Second network and MB share |
| --- | ---: | --- | --- |
| All | 430 | NET-A · 23.26% | NET-F · 13.95% |
| Canada | 270 | NET-A · 29.63% | NET-B · 18.52% |
| Japan | 160 | NET-F · 37.50% | NET-A · 12.50% |
| Germany | 0 | NET-Z · unavailable | — |

The expected fixture includes currency, charges, MB, and ranking. A Canada answer that divides by only 130 MB used the displayed two rows as its denominator. A customer, status, or currency mistake changes this fixture's numerical results.

## Compare a result locally

Copy an item such as `canada` from [expected.json](expected.json) into your local receipt file as a schema example, then replace its values with the **observed** result. Record `filters` as the effective verified scope, including the inherited country when confirmed. Omit `totalMb` if the result does not return a denominator. Use `null` for an unavailable share. Preserve row order.

```sh
node scripts/check-agent-result.mjs canada /absolute/path/to/observed-result.json
node --test
```

The CLI compares the normalized receipt it is given. It does not query OAC, extract the generated SQL, or infer hidden filters. Record any unobservable filter separately in your acceptance report. Record a separate prose check. To compare transcribed claims automatically, add a non-empty `proseClaims` array with objects like `{"network":"NET-A","measure":"mbSharePct","value":29.6,"decimals":1}`. Supported measures are `charges`, `mb` and `mbSharePct`. Include all quantitative claims you want checked. Keep live receipts outside this public repository.
