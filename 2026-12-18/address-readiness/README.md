# The Address Queue: ISO 20022 remediation under scarce analyst time

[Open the interactive exhibit](https://finance-ops-research.vercel.app/2026-12-18/address-readiness/).

**Research question.** When there are more address remediation cases than analyst minutes, does prioritizing face value or case transaction volume cover more of the risk we care about?

## Executive conclusion

In a deterministic 30-client example with 180 minutes, value-first schedules **$17.457M** face value across **190 payments**, while volume-first schedules **$10.985M** across **240 payments**. The value-first choice covers **$6.472M more**, but leaves **50 additional payments** outside the scheduled batch. These are simulated values, not actual settlements, losses avoided, compliance findings, or productivity claims.

| Priority | Clients | Minutes | Payment count | Face value | Value not scheduled |
|---|---:|---:|---:|---:|---:|
| Value per analyst minute | 9 | 177 | 190 | $17,457,000 | $12,443,000 |
| Payments per analyst minute | 9 | 179 | 240 | $10,985,000 | $18,915,000 |

Both queues leave 10 cases on evidence hold at baseline. The comparison is not a causal estimate or an optimization proof. A different arrival pattern, staffing level or source-data quality may reverse the trade-off.

## What is external evidence, and what is modeled?

[Swift’s postal-address requirement for financial institutions](https://www.swift.com/sites/default/files/files/hybrid-postal-address-industry-requirement-fi.pdf) describes the November 2026 move away from fully unstructured postal addresses for applicable CBPR+ payment messages where addresses are supplied. Structured and hybrid formats require designated town and country fields. Consult Swift’s scope, message exceptions, and authorized implementation guidance; this study is not compliance advice or a message validator.

The study models the remediation queue rather than address parsing. The deterministic generator creates 30 synthetic case-level records across three segments with repair minutes, linked payment count and USD face value. Modular arithmetic creates repeatable variation, not representative real-world rates. The eligibility gate keeps cases missing verified evidence outside the queue unless the scenario explicitly marks that evidence as received. Both policies sort by objective divided by analyst minutes, break ties by case ID and skip any case exceeding the remaining budget. This greedy strategy is intentionally transparent and is not guaranteed to maximize either objective.

## Operating recommendation

Separate evidence chasing from the executable queue. Where face value matters most, use value-first for the time-boxed batch, but report uncovered payment counts and introduce an age limit or small-case capacity reservation. Where repeated small failures create higher service disruption, protect a volume-first lane instead. Before adopting either policy with real workloads, validate evidence eligibility, estimated duration, retry rates, segment-level wait time, and analyst capacity on a held-out period. An address being scheduled, repaired, or ready for review is never equivalent to payment release.

## Reproduce and explore

Run `node test.cjs`. Serve this folder with `python -m http.server 8000`, then open `http://localhost:8000/`. Change analyst minutes, segment, evidence and policy, then compare both rankings. The interface uses the case-study visual direction from [Automark](https://github.com/themefisher/automark-astro), found on [Templens](https://templens.com/astro/automark_free_astro). The genuine particle module is copied unchanged from upstream commit `e409241d4252a27ca29f41dcc8cdace695a1a220` under [MIT](AUTOMARK-LICENSE.txt). The site's hero and client-info tiles are adapted to standalone HTML; no marketing assets, tracking or integrations are imported. The research logic and exhibit controls are original.


### Hosted component

The live exhibit uses Originkit’s [Popcorn Text](https://www.originkit.dev/components/popcorn-text) for the opening question, directly under the title, with a replay button, with study-specific text and the original animation implementation. It is shipped with the hosted application under the [Originkit license](https://www.originkit.dev/docs/licensing); the component source and compiled vendor modules are not redistributed in this repository. The underlying study and controls work independently. Reduced-motion users get a static fallback.

The two-dimensional **policy replay** uses the same planner as the totals above it. Play, pause, rewind or step either direction through the same accepted-case rank in both lanes. Live cumulative minutes, face value, payment counts and differences agree with the comparison at the final step. Changes to the main study knobs restart the replay. Play is opt-in, hidden-tab playback pauses, and reduced-motion suppresses visual tweening.
