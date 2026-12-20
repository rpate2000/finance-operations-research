# Two Legs, One Decision

[Open the interactive exhibit](https://rydham-ops-dec21.vercel.app/two-legs-one-decision) · [Reproduction script](../generate.py) · [Scenario evidence](../content.json)
What exposure changes when cash and securities are required to settle together?

### Primary source and factual context

- [CPMI–IOSCO / BIS: Principles for Financial Market Infrastructures, Principle 12](https://www.bis.org/committees/cpmi/pfmi/overview)

Principle 12 addresses financial market infrastructures settling linked obligations. To eliminate principal risk from one side settling without the other, it calls for final settlement of each obligation only if the other also settles.

### Synthetic method

Enumerate two policies and four combinations of cash and securities readiness. Compare final transfers at a single observation point. Independent legs settle when individually ready; linked legs only settle when both are ready.

### Findings from the model

- When only cash is ready, an independent cash leg can transfer alone; under the simplified linked policy, neither leg transfers yet.

- Across all four readiness combinations, two independent scenarios have one-sided settlement; no linked scenario does. These are case counts, not probabilities.

### Limits

Does not model legal finality, netting, intraday credit, settlement venues, operational failure, liquidity or replacement-cost risk. Delivery versus payment does not guarantee timely settlement or remove all risks.
