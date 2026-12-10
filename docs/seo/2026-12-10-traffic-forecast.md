# Traffic forecast: Dec 2026 – Jan 2027

**Prepared:** 10 December 2026
**Status:** projection, not a promise. Method and assumptions are stated so you can check them.

## What the Trends data actually says

Source: the Google Trends CSVs for ZA, 12 Sep – 10 Dec 2026 (`time_series_ZA_20260910-1022`)
and the 5-year weekly series (`time_series_ZA_20211113-1336`).

**1. Demand did not collapse — your rankings did.**

| Measure | Value |
| --- | --- |
| Search index ("sassa"), Oct 2026 mean | 26 |
| Search index ("sassa"), Nov 2026 mean | 31 |
| Search index ("sassa"), Dec 2026 mean so far | 26 |
| Peak demand | **19 Nov 2026** ("status check" = 99, "check status" = 100, "sassa" = 81) |
| Our clicks, Oct | ~2,150/day |
| Our clicks, 19–25 Nov | ~721/day |
| Our clicks, 1–7 Dec | ~48/day |

November demand was *higher* than October, and 19 November was the demand peak of the quarter.
Your 26 November drop happened **after** peak demand, on roughly flat search volume. A ~97% fall
in clicks against a ~15% fall in demand is a ranking event, not seasonality.

**2. December is seasonally *weaker* than November; January is the peak.**

5-year monthly index for "sassa srd":

| Year | Nov | Dec | Jan |
| --- | --- | --- | --- |
| 2022/23 | 57 | 49 | 52 |
| 2023/24 | 36 | 31 | 48 |
| 2024/25 | 39 | 33 | 48 |
| 2025/26 | 40 | 50 | **71** |

December runs ~10–15% below November; January runs ~40–55% above December. January 2026 was
the highest SRD month in the whole five-year series. **So "beat November" in December is fighting
the season** — December is the wrong month to judge the recovery by.

**3. Demand rose sharply on 10 December.**

"Sassa" 22 → 49, "status check" 30 → 40, "SASSA Status Check" 14 → 17 in a single day. That is a
news-driven jump and it lines up with the December SRD announcement. The December page shipped
on 9 Dec, one day before it.

## Forecast

Baseline: 48 clicks/day on 2.8K impressions/day, average position 14–18, as of 1–7 Dec.

| Window | Demand driver | A: no recovery | B: partial (planned) | C: full restoration |
| --- | --- | --- | --- | --- |
| 11–20 Dec | none | 50–80/day | 80–150/day | 200–400/day |
| **21–24 Dec** | **SRD 21–23 Dec** | **120–200/day** | **300–600/day** | **1,200–2,000/day** |
| 25–31 Dec | festive tail | 60–100/day | 100–200/day | 400–700/day |
| **Dec total (11–31)** | | **~1,500–2,300** | **~3,000–5,500** | **~9,000–15,000** |
| 1–4 Jan | Jan grants announced | 80–120/day | 200–350/day | 600–1,000/day |
| **5–8 Jan** | **grant paydays** | **150–250/day** | **400–800/day** | **1,500–2,500/day** |
| 9–18 Jan | lull | 60–100/day | 150–300/day | 500–900/day |
| **19–23 Jan** | **Jan SRD dates** | **120–200/day** | **300–600/day** | **1,200–2,000/day** |
| 24–31 Jan | month-end | 60–100/day | 150–250/day | 500–800/day |
| **Jan total** | | **~2,500–4,000** | **~7,000–12,000** | **~25,000–35,000** |

**Which one you get is almost entirely a ranking question, not a content question.** The content
and technical work is now in place; A, B and C differ by where Google places us, not by what we
publish.

## The honest answer on "2,000+ clicks/day"

- **2,000+/day in December: no.** October's 2,150/day was a peak that needed full top-10 coverage
  of the SASSA query cluster. December demand is lower than October and we start from 48/day.
- **2,000+/day average in January: not realistic.** Even scenario C (~1,000/day average) is below
  the old October baseline, because January demand, while the seasonal peak, is not 3× October's.
- **2,000+/day is achievable in Feb–Mar 2027 if the 26 Nov demotion fully reverses.** That is the
  realistic horizon for the target you actually want. If the demotion was a site-level quality
  demotion, recovery is measured in months, not days — the fixes remove eligibility problems but
  Google has to re-evaluate the whole site.

December's job is not to hit 2,000/day. It is to (a) capture the 21–24 Dec and 5–8 Jan windows,
(b) prove the trend has turned, (c) enter January with impressions recovering.

## Decision points

| Date | Check | Read |
| --- | --- | --- |
| **15 Dec** | GSC: `/status-check` impressions, last 7 days | ≥1,000/week → run the title test 15–22 Dec. Below that → 14-day test or hold. |
| **22 Dec** | Site impressions/day | >6K/day = recovery underway. 4–6K = flat, keep going. <4K = the quality fixes are not moving it; check GSC → Security & Manual Actions, and treat this as a site-level demotion needing months. |
| **5 Jan** | Average position | 14–18 unchanged → content is not the binding constraint; links + authority are. 12–14 → relevance is returning. ≤12 → recovery is real. |
| **20 Jan** | January SRD window | Did the 19–23 Jan demand peak produce a proportional spike? If not, the December work did not change ranking. |

## What actually moves the numbers from A to B

1. **Get the 301s and the December page recrawled.** Request indexing for
   `/dates/december-2026`, `/payment-calendar`, `/status-check`, and the festive-closure post.
2. **The 15 Dec `/status-check` title test.** It is the single highest-impression page in the
   cluster; CTR is the one lever that pays off without new links.
3. **Internal links into the December/January pages** from the pages that still rank — every link
   is a vote for the URL you want in the 21–24 Dec window.
4. **Links.** Nothing in this repo creates authority. A site-wide demotion is recovered with
   relevance *and* authority signals; the content work only clears the first half.
