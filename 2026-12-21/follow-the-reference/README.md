# Follow the Reference

[Open the interactive exhibit](https://rydham-ops-dec21.vercel.app/follow-the-reference) · [Reproduction script](../generate.py) · [Scenario evidence](../content.json)
What can an operations analyst conclude from the latest visible payment observation?

### Primary source and factual context

- [Swift: What is a Unique End-to-end Transaction Reference (UETR)?](https://www.swift.com/payments/what-unique-end-end-transaction-reference-uetr)

Swift describes the UETR as a 36-character identifier used to trace payments end to end. In its routing guidance, intermediaries pass on the received reference rather than issuing a new one.

### Synthetic method

Replay one fictional payment using elapsed observation time. Show only observations available by the selected time. This model treats absence of a terminal observation as unknown.

### Findings from the model

- At minute 25 the intermediary receipt is observable, but the beneficiary outcome is unknown.

- At minute 43 the same synthetic record gains a credited confirmation. The change is in the evidence available to the viewer.

### Limits

No live network or tracker access. Event labels and times are illustrative, not Swift message codes, service guarantees, a complete state machine, or actual bank results. The timestamps are observation times, not proven internal processing times.
