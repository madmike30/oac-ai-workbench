---
name: oac-browser-authoring
description: Author or verify Oracle Analytics Cloud content in the signed-in browser when the user requests the UI, MCP lacks an operation, or a consumer interaction needs testing.
---

# Author and verify OAC in the browser

Use the [browser authoring guide](../../../docs/browser-authoring.md) for business requirements, native editor routes, and the [synthetic handoff](../../../docs/browser-authoring.md#synthetic-browser-handoff).

1. Identify the step requiring the browser. Resolve the approved catalog target and capture the expected business result, source grain, metric definitions, and filter or role scope.
2. Use the native editor to make the requested change. Hand sign-in to the user if needed. After an interruption, inspect the saved location and resume from the first unverified step.
3. Reopen the saved item. Check interactive workbooks in View, with the author-defined state where available. Test attached Agents in View or Preview. Compare results against an independent baseline and verify consumer access separately where required.
4. Report the saved outcome and gaps. Keep tenant details, credentials, and diagnostic captures outside public artifacts.
