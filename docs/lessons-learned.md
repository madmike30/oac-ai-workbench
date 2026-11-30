# Lessons learned

These are generalized observations and checks. The test inputs in this repository are synthetic.

| Failure | Prevention | Verification |
| --- | --- | --- |
| A configured MCP server has no working session | Use the supported client or bridge. For stateful HTTP, complete initialization and preserve the server-issued session ID for later calls. | Run a scoped catalog read after tool discovery. [Oracle's HTTP session initialization guide](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acsdv/http-session-initialization.html). |
| A file upload succeeds and the dataset creation request times out | Treat upload and catalog save as separate operations. Look for the exact dataset name and destination folder before repeating the write. | Reopen the saved dataset and verify its fields. |
| Database comments are assumed to populate the AI index | Map approved source comments to OAC AI Descriptions and preserve business units and grain. | Read back the descriptions and inspect the Agent fields. |
| A renamed field appears in a workbook but is unavailable to the Agent | Recheck completed indexing and Use In Agent after a rename. | Run a question using the changed dimension. |
| Visualization filters work but the Assistant uses a different scope | Verify the Agent filter, workbook parameter, and attachment mapping as separate settings. | Ask the same simple aggregate in fresh conversations with two different selections made only in the workbook. Compare both results with the workbook and an independent baseline. |
| The Agent answers a scoped total and fails on a question that combines ranking, distinct counts, and share of total | Test the standalone Agent, workbook context, and compound question separately. | Use a known total to check the Agent and filter binding, then validate the ranking, counts, and share against the full filtered baseline. Record which checks passed. |
| A generated query invents customer or status filters | Define permitted filter sources and All behavior. Use a fixture whose result changes under an accidental restriction. | Compare the filter set and amounts with an independent baseline. |
| Top N inflates each displayed team's pipeline share | Calculate the total pipeline amount across eligible rows before limiting ranked groups. | Include a nonzero sales team outside Top N and confirm its contribution stays in the denominator. |
| A generated explanation disagrees with its table | Evaluate the data table and prose separately. | Validate each numerical claim and report prose discrepancies even when rows match. |
| An authored workbook looks correct before save | Reopen the saved artifact as a consumer. | Test filter response, drills, labels, hover, and geographic matches. |

See [regression fixtures](../examples/sales-pipeline/README.md) and [consumer acceptance](workbooks.md#consumer-acceptance).
