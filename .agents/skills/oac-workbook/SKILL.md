---
name: oac-workbook
description: Design, copy through MCP, update, and verify Oracle Analytics Cloud workbooks. Use for shared calculations across workbooks, visualizations, drill paths, filter scopes, color, tooltips, and consumer testing.
---

# Author an OAC workbook

In the toolkit checkout, choose the [visual design examples](../../../docs/workbooks.md#choose-visuals-by-the-question-they-answer), [MCP copy and verification workflow](../../../docs/workbooks.md#copy-and-verify-a-workbook-through-mcp), or [shared calculations workflow](../../../docs/workbooks.md#reuse-a-calculation-across-workbooks). [Oracle workbook documentation](https://docs.oracle.com/en/cloud/paas/analytics-cloud/acubi/)

1. Establish the business question, dataset, units, filter scope, and catalog destination. Read the current workbook before editing and preserve its unaffected presentation and drill behavior.
2. Tie each visual to a question. Use a scatter plot to compare two shares, a table for exact ranks, a map for recognized geography, and a flow diagram for meaningful ordered stages. Give color and size a consistent semantic role.
3. Write short visible captions and use title or mark tooltips as the visual supports them. Verify wrapping and field labels in consumer view.
4. Use a documented save operation with a validated, target-compatible payload, or use the native editor. For template-first JSON, see the [upstream authoring skill](https://github.com/oracle-samples/oracle-aidp-samples/blob/main/ai/skills/analytics/workbook-authoring/SKILL.md).
5. Reopen as a consumer and test filter changes, drills, mark values, and units. Check changes to shares and Top N against a scoped baseline.
6. When copying, resolve both item IDs and apply edits only to the copy. For a shared calculation, use Shared Objects on the common source and test it in two workbooks under matching filters. A shared definition edit affects its consumers.

Report the saved target and verified consumer actions. Distinguish local generation, export, and live save.
