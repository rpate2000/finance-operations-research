from itertools import product
from pathlib import Path
import json

observations = [
    {"minute": 0, "event": "Instruction sent", "conclusion": "Instruction observed; beneficiary outcome unknown."},
    {"minute": 9, "event": "Intermediary receipt observed", "conclusion": "Receipt observed; beneficiary outcome unknown."},
    {"minute": 43, "event": "Credited confirmation observed", "conclusion": "A credited confirmation is present in this synthetic record."},
]
trace = [
    {"minute": t, "observations": [e for e in observations if e["minute"] <= t],
     "outcome": "Credited confirmation observed" if t >= 43 else "Unknown"}
    for t in (0, 8, 9, 25, 42, 43, 60)
]
dvp = []
for linked, cash_ready, securities_ready in product((False, True), repeat=3):
    cash_final = cash_ready and (securities_ready or not linked)
    securities_final = securities_ready and (cash_ready or not linked)
    dvp.append(dict(linked=linked, cashReady=cash_ready, securitiesReady=securities_ready,
                    cashFinal=cash_final, securitiesFinal=securities_final,
                    oneSidedPrincipalExposure=cash_final != securities_final))

result = {
 "follow_the_reference": {
   "title": "Follow the Reference",
   "question": "What can an operations analyst conclude from the latest visible payment observation?",
   "sources": [{"publisher": "Swift", "title": "What is a Unique End-to-end Transaction Reference (UETR)?", "url": "https://www.swift.com/payments/what-unique-end-end-transaction-reference-uetr"}],
   "sourcedFacts": ["Swift describes the UETR as a 36-character identifier used to trace payments end to end. In its routing guidance, intermediaries pass on the received reference rather than issuing a new one."],
   "method": "Replay one fictional payment using elapsed observation time. Show only observations available by the selected time. This model treats absence of a terminal observation as unknown.",
   "findings": ["At minute 25 the intermediary receipt is observable, but the beneficiary outcome is unknown.", "At minute 43 the same synthetic record gains a credited confirmation. The change is in the evidence available to the viewer."],
   "limits": "No live network or tracker access. Event labels and times are illustrative, not Swift message codes, service guarantees, a complete state machine, or actual bank results. The timestamps are observation times, not proven internal processing times.",
   "scenarioEvidence": trace
 },
 "two_legs_one_decision": {
   "title": "Two Legs, One Decision",
   "question": "What exposure changes when cash and securities are required to settle together?",
   "sources": [{"publisher": "CPMI–IOSCO / BIS", "title": "Principles for Financial Market Infrastructures, Principle 12", "url": "https://www.bis.org/committees/cpmi/pfmi/overview"}],
   "sourcedFacts": ["Principle 12 addresses financial market infrastructures settling linked obligations. To eliminate principal risk from one side settling without the other, it calls for final settlement of each obligation only if the other also settles."],
   "method": "Enumerate two policies and four combinations of cash and securities readiness. Compare final transfers at a single observation point. Independent legs settle when individually ready; linked legs only settle when both are ready.",
   "findings": ["When only cash is ready, an independent cash leg can transfer alone; under the simplified linked policy, neither leg transfers yet.", "Across all four readiness combinations, two independent scenarios have one-sided settlement; no linked scenario does. These are case counts, not probabilities."],
   "limits": "Does not model legal finality, netting, intraday credit, settlement venues, operational failure, liquidity or replacement-cost risk. Delivery versus payment does not guarantee timely settlement or remove all risks.",
   "scenarioEvidence": dvp
 }
}
assert [len(x["observations"]) for x in trace] == [1, 1, 2, 2, 2, 3, 3]
assert [x["outcome"] for x in trace] == ["Unknown"]*5+["Credited confirmation observed"]*2
# Independent truth table, order FF, FT, TF, TT for input readiness.
assert [(s["cashFinal"],s["securitiesFinal"]) for s in dvp] == [(0,0),(0,1),(1,0),(1,1),(0,0),(0,0),(0,0),(1,1)]
assert sum(s["oneSidedPrincipalExposure"] for s in dvp if s["linked"]) == 0
assert sum(s["oneSidedPrincipalExposure"] for s in dvp if not s["linked"]) == 2
Path(__file__).with_name("content.json").write_text(json.dumps(result, indent=2, ensure_ascii=False)+"\n")
print("PASS: observation counts and cutoffs; eight settlement states and exposure totals")
