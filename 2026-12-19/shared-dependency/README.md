# The Shared Dependency

[Open the live demo](https://rydham-ops-dec19.vercel.app/shared-dependency/)
**Decision:** Which dependency would you separate first before calling the alternate processing route resilient?

Two routes may share a dependency such as a processing service. If that service fails, the alternate route does not provide protection against that failure. The [HKMA Supervisory Policy Manual OR-2](https://brdr.hkma.gov.hk/chi/doc-ldg/docId/getPdf/20220531-2-EN/OR-2.pdf), sections 4–7, motivates setting tolerances, mapping dependencies, and testing severe but plausible disruptions. It applies to Hong Kong authorized institutions. This exhibit does not assess any real institution or compliance.

## Method and finding
Hold arrivals and processing capacity constant. Compare a shared dependency outage with a scenario where the alternate route is independent. In both scenarios the primary route returns at minute 45; only one route runs at once. With 12 items arriving per minute, one active route can process 20 items per minute. The independent route takes over at minute 10. At minute 45, the shared route has 540 open items and the independent route has 120. The corresponding queues clear at minute **113** and **60** respectively. Under a hypothetical 90-minute tolerance only the independent alternative passes.

Backlog counts are measured at primary restoration, not peak backlog. The model conservatively does not drain the pre-cutover backlog before restoration; it only uses the alternate capacity to process incoming work in that interval. This abstracts a deliberately ring-fenced alternate lane (disrupted items require separate replay). The model omits rate variation, priority traffic, health-check overhead, provider-level failover probability, and redundant active/active capacity.

## Reproduce
Run `node --test model.test.mjs`. Serve this folder on a static web server for the interactive exhibit. No dependencies, real data, private records, or runtime calls. All values are scenario inputs, not observed results.

## Browser preview

![Desktop dashboard](dashboard-1440.png)

[Phone dashboard screenshot](dashboard-390.png)
