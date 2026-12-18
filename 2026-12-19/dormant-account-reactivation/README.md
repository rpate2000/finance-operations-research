# Dormant Account Reactivation

[Open the live demo](https://rydham-ops-dec19.vercel.app/dormant-account-reactivation/)

A separately counted, primary-sourced historical research brief with a synthetic interactive exhibit, not a portfolio project or compliance advisory. Compare case routing versus missing evidence for existing accounts; this is not an onboarding study.

## Primary sources

- [RBI circular, 1 January 2024 (ID 12589)](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12589&Mode=0), especially §§6.1–6.5: all-branch KYC updating, second authorization and recordkeeping, and a three-working-day processing window from complete application receipt.
- [RBI amendment, 12 June 2025 (ID 12864)](https://rbi.org.in/Scripts/NotificationUser.aspx?Id=12864&Mode=0), §4: replacement of paragraph 6.1; retains non-home access, asks banks to endeavour to provide V-CIP, and allows prescribed use of authorized Business Correspondents. This is not the first introduction of non-home access.

## Reproduce

Run `node test.mjs`, then `python3 -m http.server 8000` and open `http://localhost:8000/`. No third-party runtime dependencies. Source links need internet access.

Model grain: one fictional request, 6,000 requests; seed 74145, 32-bit LCG. Route is independently allocated among home, non-home and a hypothetical non-home-to-home handoff. Missing evidence occurs with a nominal probability of 33%. Processing is one to three uniformly chosen simulated working days; a handoff adds the selected scenario delay after completeness. An incomplete request adds the chosen base evidence repair plus zero to two days before completion. No personal, institutional, measured performance or customer information is used. Aggregate metrics are generated locally in the browser.

In the default model, 1,341 of 1,966 handoff requests exceed three simulated working days after completeness, versus none in the assumed no-handoff comparison. This follows from the model's assumptions; it is not a bank performance estimate. Removing the handoff removes those exceedances. Removing base evidence repair alone reduces intake-to-finish time in incomplete cases without changing post-completeness exceedances. No statistical or causal claim about observed operations is made.

## Release checks

GetDesign attempted in the release workflow but credits were unavailable. Watermelon search compared DataTable 12 (search/export), DataTable 4 (filter-heavy) and DataTable 1 (compact table rows). Native controls and a semantic table were selected, with no registry component copied or installed. Unslop integration not exposed; manual pre/post audit used (spacing, color, icon necessity, copy, typography, layout, details, visuals and motion). Narrow report grid, clear split between sourced facts and simulation, no icon or motion dependencies. No optional motion implemented. Browser checks require running the local server; public deployment is not claimed.
