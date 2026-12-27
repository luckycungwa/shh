# Recovery assessment — November/December 2026

**Prepared:** 12 December 2026
**Data:** GSC export `…-2026-12-12 (2).zip` (web, last 28 days = **13 Nov – 10 Dec 2026**),
prior export of 9 Dec (8 Sep – 7 Dec), git history, live crawl, `srdstatustool.co.za` +
`checkgrantstatus.co.za`.
**Scope:** assessment + one code fix. No URL, canonical, robots or redirect changes.

---

## 1. Verdict

The on-page work is not the problem and was never going to be enough. Two separate things
happened, and only one of them was ours:

1. **12 Nov — our fault.** A 27-commit deploy changed `/status-check` metadata; traffic
   collapsed; it was restored on 16 Nov and partially recovered by 19 Nov. Already documented
   in `2026-12-09-decline-diagnosis.md`.
2. **26 Nov — not our code.** `main` was byte-identical from 16 to 29 Nov. Impressions fell
   19,171 → 9,040 → 4,179 → 2,914 in four days and average position went 9.9 → 15.7–18.0
   across the whole property. That is a **site-level** event, not a page-level one.

Underneath both: **October was not a baseline, it was a peak.** On 8–9 Nov the site did
8,640 / 8,707 clicks at position **7.2** — 2.2× October's daily impression average and a
*better* position than October. A site that sits at **position 17.43 for "sassa status check"**
does not organically do 355,000 impressions in one day. That was an event-driven spike
(the strategy doc itself targets "the official SASSA website's downtime"). The event ended.
The site returned to — and below — its true baseline.

**You cannot recover October. It was a spike, not a ranking.** The goal has to be a durable
position-8 site on the evergreen queries, which is a different and slower job.

---

## 2. What the 28 days actually show

| Window | Clicks/day | Impressions/day | Avg position |
|---|---:|---:|---:|
| October (per 9 Dec export) | ~2,150 | ~160,000 | ~8.8 |
| 9 Nov (peak) | 8,707 | 355,617 | **7.2** |
| 19 Nov (recovery peak) | 1,099 | 36,430 | 8.9 |
| 26 Nov (drop starts) | 187 | 9,040 | 10.0 |
| 28 Nov – 3 Dec | 42–71 | 2,500–3,700 | 9.9–18.0 |
| 4–10 Dec (last 7 days) | **84** | **~3,100** | 13.7–15.3 |

- 28-day total: **8,215 clicks, ~481,000 impressions, 293 clicks/day.**
- Last 7 days: **588 clicks, 84/day.** That is **~4% of October's clicks and ~2% of its impressions.**
- The 9–10 Dec pickup (158 and 139 clicks) is real, but it is also the December payment cycle
  starting. Do not read it as SEO recovery on its own.

### Position distribution (top 1,000 queries)

| Position | Queries | Impressions | Clicks |
|---|---:|---:|---:|
| 1–3 | 41 | 670 | 92 |
| 4–10 | 464 | 183,975 | 2,335 |
| 11–20 | 427 | 207,620 | 4,570 |
| 21–30 | 53 | 1,403 | 197 |

**Only 41 queries rank in the top 3.** 427 queries sit at 11–20 holding more impressions than
the entire 4–10 block. The site is broad but shallow — it is *present* on hundreds of queries
and *winning* almost none of them.

---

## 3. Where the loss actually sits (ranked by recoverable value)

### 3.1 `/payment-calendar` is half the property and converts at 0.57%

| Page | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| `/payment-calendar` | 1,421 | **248,802 (51%)** | **0.57%** | 8.86 |
| `/status-check` | 4,634 | 114,330 | 4.05% | 11.93 |
| `/` | 722 | 38,758 | 1.86% | 11.10 |

One page takes **51% of all impressions** and turns them into **17% of clicks**. This was caused
by a genuine intent bug: `getDisplayedMonth()` shows the *current* month, so throughout
mid-November the page was titled **"November 2026"** while people were already searching
**"sassa payment dates for december 2026"**. They saw a November title, and did not click.

**That was fixed on 8 December.** The title is now dynamic and month-correct
("SASSA Payment Dates December 2026 & January 2027 | SRD R370"). This is the single biggest
CTR leak on the site and it is already plugged — it needs to be *left alone* and watched.

### 3.2 163,000 impressions sit in queries with under 1% CTR

| Query | Clicks | Impressions | Position | CTR |
|---|---:|---:|---:|---:|
| sassa november 2026 srd dates | 131 | 99,561 | 10.35 | 0.13% |
| sassa payment dates for november 2026 | 101 | 21,974 | 5.28 | 0.46% |
| sassa payment dates for december 2026 | 6 | 6,526 | **4.86** | **0.09%** |
| sassa december 2026 payment dates | 7 | 4,089 | 8.89 | 0.17% |
| sassa grant dates for december 2026 | **0** | 2,319 | **4.38** | **0.00%** |

Ranking at **4.38–5.28** and earning **0–0.2%** CTR is not normal (position 4–5 should convert
4–7%). The most likely explanation is the same month-mismatch bug during the window, not a
present-day defect — the live December title now matches the query exactly. **This is the first
thing to re-measure on 19 December** (see §7). If it is still near-zero at position 5 *with a
correct title*, the cause is a SERP-appearance problem and needs day-level query data, not more
title edits.

### 3.3 The head term is the real ceiling

| Query | Position | CTR |
|---|---:|---:|
| `sassa status check` | **17.43** | 8.47% |
| `srd status check` | 13.65 | 6.56% |
| `370 status check using id number` | 9.47 | 2.50% |

Note the shape: CTR of **8.47% at position 17** is exceptional — when people see it, they pick it.
The title is not the problem. **The page is simply not ranked.** And we rank better on
long-tail variants (9.47) than on the head term (17.43), which is the classic signature of a site
that has relevance but not authority.

### 3.4 Search appearance

Search appearance for the whole property: **"Translated results", 59 impressions.** Across
481,000 impressions the site generates no rich result of any kind. Schema is not producing
features. This is honest, not a fix: `FAQPage` no longer earns rich results for any site
(Google retired them 7 May 2026), and `HowTo` was retired in Sept 2023. Schema is not a ranking
factor here; it was never the lever.

### 3.5 The keyword build

The attached 240-keyword file resolves to **9 intents**:

| Intent group | Rows |
|---|---:|
| SASSA payment date/status queries | 50 |
| SASSA status check | 41 |
| SASSA R370 status check | 33 |
| SRD R350 status check | 30 |
| SASSA official terminology | 29 |
| SRD status check | 16 |
| SASSA appeal status check | 16 |
| SASSA grant review / compliance | 16 |
| Status check | 9 |

`sassa srd status check` alone appears 5× as a "separate" keyword. **240 keyword strings, 9 real
intents.** Building a page per keyword is a doorway-page pattern and is the one thing a spam
update reliably punishes. The correct output of that file is **9 pages, not 240** — and those 9
mostly already exist.

---

## 4. Is December going to be better?

**Yes on the calendar, no on the ranking.** Three things will be true:

1. **Clicks will rise from the trough.** Early December is always the gap between the November
   cycle and the December one. With SRD confirmed for **21–23 Dec**, the 9–10 Dec pickup should
   continue into the 20s. Expect a December average meaningfully above the 4–10 Dec figure.
2. **It will still be a fraction of October.** Even a good December cycle will not restore a
   160,000-impression/day baseline that depended on an event.
3. **The bounce will look like recovery and won't be.** A December seasonal lift on date queries
   will hide whether the evergreen head terms moved at all. If you judge December by clicks
   alone you will conclude the strategy worked and stop doing the thing that actually matters.

**The honest barometer is not December traffic. It is the position of `sassa status check`.**
It is 17.43 today. If that is not materially lower by mid-January, nothing on-page has changed
the trajectory and the constraint is authority, not content.

---

## 5. Why you are not top 8 (the part that isn't craft)

Everything technical is already correct. Verified live on 12 Dec:

| Check | Result |
|---|---|
| Status codes | 200 on all key routes |
| Canonicals | self-referencing and correct |
| Robots | `index, follow`; 0 accidental noindex |
| TTFB | 55–66 ms |
| HTML weight | 238 KB raw / **45 KB gzip** |
| Sitemap | 186 URLs, valid |
| Office pages | 20 (below the 30 threshold — **no doorway-page problem at scale**) |
| Titles | match query language on the money pages |

So "we followed developers.google.com/search/docs and it didn't work" is the wrong frame. The docs
describe eligibility, not entitlement. For `sassa status check` you are competing with the actual
South African government on a YMYL query. Google's own "Who / How / Why" guidance applies, and
position 17 is what a 3-month-old independent site with a single named author and `sameAs: []`
looks like next to sassa.gov.za.

**The gap is off-site:** links, brand/entity signals, and third-party mentions. Not one of the
28 sub-skills or 200 title tags can substitute for that, and it is the only thing that moves
a head term from 17 to 8.

Your competitors prove it: `srdstatustool.co.za` and `checkgrantstatus.co.za` are also unofficial,
also AdSense-funded, also templated — and they win because they were there first and accumulated
links. Their advantage is not content depth (we are 2–4× longer).

---

## 6. What was changed now

**`src/app/status-check/page.tsx`** — removed the deprecated `HowTo` structured data.

- Why: Google retired HowTo rich results in September 2023. It cannot produce a SERP feature and
  only adds unverified structure to the money page.
- The same three steps remain fully visible in the page body, which is what actually helps readers.
- `FAQPage` and `BreadcrumbList` are untouched.
- Verified: `tsc --noEmit` clean, `eslint` clean (2 pre-existing warnings, no errors), `next build`
  succeeds.

**`src/app/status-check/page.tsx`** — author byline and verification date added.

- The money page had no author attribution and no visible "last checked" date, while five other
  pages on the site did. It now shows `Written by Lucky Cungwa | Updated: 9 December 2026`.
- The date comes from `schedule.governance.lastVerified`, the same field `/payment-calendar` uses,
  so the two pages cannot disagree. It renders only when the current month has a governance block,
  so it can never print a guessed date.
- Owner confirmed on 12 December that the author is **Lucky Cungwa**; that is already the single
  source of truth in `AUTHOR_CONFIG` and the default author on `EditorialMeta` / `EditorialFooter`.

**`src/lib/date-format.ts`** + `EditorialMeta` / `EditorialFooter` — dates render as prose.

- `2026-12-09` now displays as `9 December 2026`. ISO dates are parsed manually because
  `new Date("2026-12-09")` is UTC midnight and can render the previous day in a local timezone.
  Non-ISO placeholders (`TBC`, `TBA`) pass through unchanged.

**`next.config.js`** — deployment identity restored.

- hCode does not export a commit variable, so `/api/deployment-status` returned `503` and
  production could not be identified. That is the reason a ranking change could not be attributed
  to a deploy. The config now falls back to `git rev-parse --short HEAD` from the build checkout.
- Verified against a local production server: `200 {"commit":"3308214"}`.

**`docs/DEPLOYMENT_NETLIFY.md`** — marked HISTORICAL / SUPERSEDED and pointed at
`DEPLOYMENT_HCODE.md`. It still claimed Netlify was the only supported target, which contradicted
the live hCode setup. hCode is confirmed as the production host.

**Left for a later pass**

- `howToSchema()` is still emitted by four template families (`/appeals/[step]`, `/banking/[slug]`,
  `/decline-reason/[slug]`, `/guides/[id]`). It is equally retired, but removing it touches dozens
  of pages at once; that is churn during a demotion for markup that is not a ranking factor. Do it
  in January, together with any other schema cleanup, not now.

Deliberately **not** changed:

- **`/payment-calendar` title** — it was fixed on 8 Dec and is correct. Changing it again would
  destroy attribution.
- **`/status-check` title/H1** — it was last changed 8 Dec and converts at 8.47%. Freeze until 15 Dec
  per the earlier diagnosis.
- **`/dates/[month]` titles** — these are already correctly differentiated (payment-calendar owns
  "SASSA payment dates {month}"; `/dates/*` owns the SRD/batch detail). Making `/dates/*` compete on
  the head date phrase would split the signal the calendar currently wins at position 8.86.
- **No new pages.** The competitor gap work was completed 10–11 Dec; adding more now would add
  footprint during a demotion.

---

## 7. The plan that can actually recover this

Sequenced by expected effect, not by effort.

**Phase A — hold still and measure (13–19 Dec)**
1. No title, URL, canonical, robots or hosting change on `/status-check`, `/payment-calendar`,
   `/` or `/dates/december-2026` before 19 December.
2. Freeze hosting/DNS. Three migrations in ten days, an apex on Caddy and `www` on Cloudflare,
   and a `/api/deployment-status` that returns no commit SHA means **you cannot currently prove
   what is live.** Fix deployment identity first — everything else depends on being able to
   attribute a change.
3. On 19 Dec, pull Pages × Query × Date for these four and record position + CTR:
   `sassa status check`, `srd status check`, `sassa payment dates for december 2026`,
   `sassa grant dates for december 2026`. That single table decides Phase B.

**Phase B — the one thing that is actually missing (off-site)**
4. `AUTHOR_CONFIG.sameAs` is still empty. The owner confirmed the author is **Lucky Cungwa**, which
   is already what `AUTHOR_CONFIG`, `EditorialMeta`, `EditorialFooter`, the `/authors` page and the
   `/dates/*` schema all use — so there is nothing to change in the name. What is still missing is
   **profile URLs**: LinkedIn, X, Facebook, YouTube — whichever genuinely exist. Supply them and they
   go straight into `sameAs`. Do not invent profiles; an unverifiable `sameAs` is worse than none.
5. Earn 5–8 real referring domains. The only realistic paths in this niche: SA money/deals
   publishers, community Facebook groups, and being quoted as a source when SASSA changes dates.
   You already beat `srdstatustool` to the 21–23 Dec information; publishing a **dated, citable
   news post** with the named SASSA spokesperson is what gets picked up. That is the differencing
   move, and it is a publishing/cadence problem, not an on-page one.

**Phase C — consolidation, not expansion (January)**
6. Retire past-month `/dates/september-2026` and `/dates/october-2026` from the sitemap (keep
   reachable). Two stale months of duplicated structure add footprint and no traffic.
7. Re-test `/status-check` title once: add the **R350 / 350** bridge. R350 wording is ~25% of
   impressions and appears in no title. Do this **only** after Phase A measurement, as one change,
   for 7 days.

**Do not do:** build pages for the 240 keywords, add FAQ/HowTo schema expecting rich results,
run more metadata passes, or migrate hosting again before January.

---

## 8. What success looks like (and what does not)

| Signal | Today | Target by mid-Jan | Means |
|---|---:|---:|---|
| `sassa status check` position | 17.43 | ≤12 | on-page + any authority is landing |
| Query count in top 3 | 41 | 80+ | relevance broadening |
| `/payment-calendar` CTR | 0.57% | ≥2.5% | 8 Dec title fix held |
| Referring domains | unknown | +5 real | the actual constraint moved |

Clicks will go up in December regardless. **Grade the recovery on position and referring domains,
not on December clicks.**
