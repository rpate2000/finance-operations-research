# The Missing Funding Day

[Open the interactive exhibit](https://finance-ops-research.vercel.app/2026-12-18/settlement-calendar/).
*Finance Operations Research | 18 December 2026 | Securities settlement and FX funding*

**Question.** Does a security marked T+1 automatically have cash available from its FX conversion on that same value date? **No.** A local securities settlement calendar and a dual-currency FX calendar can yield different dates. Resolve the funding route before releasing the ticket.

## What the primary sources establish

The [SEC investor bulletin](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/new-t1-settlement-cycle-what-investors-need-know-investor-bulletin) explains that the standard cycle for most covered U.S. transactions shortened to one business day in May 2024. The [Canadian Securities Administrators’ adoption announcement](https://www.securities-administrators.ca/news/csa-announces-adoption-of-amendments-to-national-instrument-24-101-institutional-trade-matching-and-settlement/) describes the corresponding Canadian transition. Neither source is used as authority for the FX settlement mechanics in this model. The fixtures are illustrative, not historical dates.

## Synthetic benchmark

At D0, an illustrative purchase needs **CAD 365,000**. D1 is CAD-open and USD-closed. D2 is open in both currencies. Local T+1 falls on D1, while the hypothetical currency conversion can first settle on D2. Under the assumed 5% ACT/365 annual cash rate and 2 bps incremental fee, one day costs CAD 50 plus CAD 73 in fees.

| Policy | D1 uncovered cash | Modeled additional cost | Operational trade-off |
|---|---:|---:|---|
| Wait for joint-date FX proceeds | CAD 365,000 | Not estimated | No D1 cash coverage; penalties and outcomes are not modeled |
| Pre-position local currency on D0 | CAD 0 | CAD 123.00 | Uses earlier liquidity and assumes D0 execution is available |
| Bridge on D1 and repay on D2 | CAD 0 | CAD 123.00 | Depends on approved credit capacity, currency and cutoff |
| Aligned-calendar comparison | CAD 0 | CAD 0.00 | No incremental calendar-gap action in this model |

The same arithmetic assumes equal rates and fees, **not** that these choices have equal real cost or risk. On a Canada-only closure, the model flags USD purchases instead; on aligned calendars, neither market is flagged. Switching currency changes the unit of account, so the comparison does not claim a converted P&L.

## Suggested operational control

1. Compare the security’s local contractual settlement date with the executable FX value date and cash-release cutoff.
2. If the FX date follows the security date, route to Treasury for approval of local cash, a committed bridge or another documented option. No presumed funding when calendars are missing or stale.
3. Store both calendars, their versions, both value dates, the cutoff, and the approved funding evidence on the ticket. Keep outcome evidence separate from date calculations.

## Reproduce and inspect

Run `node test.cjs` for deterministic date, currency, cash and cost assertions. Open `index.html` via a local static server. The demo exposes three calendar fixtures, two security markets, and editable notional, cash rate, and fees. **What changed?** distinguishes scope from policy and marks currency changes as not directly comparable.

The study does not model actual holiday calendars, FX spot conventions, settlement eligibility, cutoffs, partial settlements, borrow limits, FX quotes or regulatory obligations. D0–D2 are consecutive calendar days by construction; costs are sensitivity illustrations, not pricing or advice. No employer, client or production data is used.

## Exhibit design and reuse

The research page uses a static adaptation of Themefisher Bigspring Light Astro’s centered hero and three-card feature section, preserving its teal, white, and mint tokens, and adding an original scenario exhibit. The template is listed in [Templens](https://templens.com/astro/bigspring-light_free_astro); upstream [MIT license](https://github.com/themefisher/bigspring-light-astro/blob/main/LICENSE) is included in assets. [Tabler Icons](https://github.com/tabler/tabler-icons) SVGs are unchanged and MIT-licensed; notice included. No Originkit component source is redistributed.

### Night Rail edition

The current hero uses an original flat two-track exhibit. Both tracks move their value-date markers when the scenario changes. The lower article retains the earlier Bigspring-derived content sections and the original Tabler artwork; their notices are included. The hero intentionally differs from the upstream template. Reduced-motion mode disables animated marker travel.


### Hosted component

The live exhibit uses Originkit’s [Curved Marquee](https://www.originkit.dev/components/curvedmarquee) for the opening research-topic ticker, directly under the title, with study-specific text and the original animation implementation. It is shipped with the hosted application under the [Originkit license](https://www.originkit.dev/docs/licensing); the component source and compiled vendor modules are not redistributed in this repository. The underlying study and controls work independently. Reduced-motion users get a static fallback.

### Day-by-day funding replay

The replay applies the selected synthetic calendars to the unchanged model. D0–D2 checkpoints show security and FX availability and what waiting, pre-positioning, or an approved bridge would mean on that day. The displayed policy cost is the model’s incremental cost for the scenario, not a running balance. “Uncovered cash” is cash needed at the security date before joint FX proceeds, not evidence that settlement occurred. Use Play/Pause or step manually. Reduced-motion mode eliminates transitions and makes Play a single-step action.
