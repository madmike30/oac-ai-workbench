# Lessons learned

These are generalized observations and checks. The test inputs in this repository are synthetic.

| Failure | Prevention | Verification |
| --- | --- | --- |
| A configured MCP server appears connected, but has no working session | Check the tool inventory and a scoped read after authentication. | Observe a valid probe response from the expected endpoint family. |
| Database comments are assumed to populate the AI index | Map approved source comments to OAC AI Descriptions and preserve business units and grain. | Read back the descriptions and inspect the Agent fields. |
| A renamed field appears in a workbook but is unavailable to the Agent | Recheck completed indexing and Use In Agent after a rename. | Run a question using the changed dimension. |
| Visualization filters work but the Assistant uses a different scope | Verify the Agent filter, workbook parameter, and attachment mapping as separate settings. | Ask the same natural question with different selections made only in the workbook. |
| A generated query invents customer or status filters | Define permitted filter sources and All behavior. Use a fixture whose result changes under an accidental restriction. | Compare the filter set and amounts with an independent baseline. |
| Top N inflates each displayed team's pipeline share | Establish the eligible usage denominator before limiting ranked groups. | Include a nonzero sales team outside Top N and confirm its contribution stays in the denominator. |
| A generated explanation disagrees with its table | Evaluate the data table and prose separately. | Validate each numerical claim and report prose discrepancies even when rows match. |
| An authored workbook looks correct before save | Reopen the saved artifact as a consumer. | Test filter response, drills, labels, hover, and geographic matches. |

See [regression fixtures](../examples/sales-pipeline/README.md) and [consumer acceptance](workbooks.md#consumer-acceptance).
