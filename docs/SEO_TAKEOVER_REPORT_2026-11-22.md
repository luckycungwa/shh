# SASSA Help Hub — Competitive SEO Takeover Report

**Date:** 22 November 2026
**Data:** Google Search Console export `sassahelphub.co.za-Performance-on-Search-2026-11-22.zip` (Web search, last 3 months: 20 Aug – 19 Nov 2026)
**Repository:** `luckycungwa/shh` (Next.js 16 App Router, 196 sitemap URLs, 261 prerendered pages)

---

## 1. Executive summary

Three findings, in order of importance:

1. **The site is not losing to competitors on content. It is losing on stability.** Traffic collapsed on 12 November 2026 and has only just begun to return. Weekly clicks went from **31,010 (6–12 Nov) to 3,073 (13–19 Nov)** — a 90% drop — while average position barely moved (8.71 → 8.76). That is not a ranking loss; it is a loss of visibility. The same pattern happened on 31 August 2026 and recovered. **No amount of title rewriting fixes this. It is the single thing standing between the site and its traffic goals.**
2. **The site already has competitive depth.** `/status-check` carries 4,210 words of body copy, 12 H2s, 42 H3s, FAQPage + HowTo schema and 84 internal links. That is on par with the best competitor (`srd-check.com`, 5,867 words) and ahead of `vsrd.co.za` (3,505) and `sassa-status.web.za` (4,533). The problem is not "too little content".
3. **The site is leaving measurable clicks on the table through broken snippets.** 27 of 261 pages were publishing truncated, malformed titles such as `SASSA Payment Dates November 2026 | Full | SASSA Help Hub` and `SASSA Status: 'Alternative Income | SASSA Help Hub`. The biggest affected page (`/payment-calendar`) has **1.35M impressions** in the period. These are now fixed (see §8).

**Verdict on "top 6 by January 2027":** achievable for individual long-tail queries, **not credible as a blanket target** for the head terms while visibility oscillates by 90% month to month. The binding constraint is site-level stability and authority, not on-page optimisation. §10 sets out what would actually move the needle.

---

## 2. Data caveats (what this export can and cannot answer)

Being explicit, because several items in the brief cannot be answered from the supplied file:

| Brief item | Status |
|---|---|
| Last 7 days / last 28 days / previous 28-day comparison | **Not possible.** The export is a single 3-month aggregate plus a daily totals chart. There is no period dimension and no 7/28-day split. |
| Query ↔ page pairs | **Not possible.** `Queries.csv` and `Pages.csv` are separate top-1000/top-200 tables with no join key. Attribution below is inferred from query wording + page content, and labelled as such. |
| Newly appearing / declining queries | **Not possible** from one snapshot. Would need a second export for a comparison window. |
| Country / device performance | **Done** (§3.4). |
| Competitor keyword footprint, traffic, page-one keywords, keyword difficulty | **Not possible.** No SpyFu/Semrush/Ahrefs access in this environment. I did **not** invent numbers. §5 uses only publicly observable facts I fetched directly from each competitor's site. |
| Keyword search volume | **Not available.** No volume source was connected. I have deliberately omitted a "Search Volume" column rather than fabricate one; impressions from GSC are used as the demand proxy and labelled as such. |

---

## 3. Search Console analysis

### 3.1 Headline (3 months)

| Metric | Value |
|---|---|
| Clicks | **130,007** |
| Impressions | **8,926,850** |
| CTR | **1.46%** |
| Pages in sitemap | 196 |
| Queries in export (top 1000) | 1,000 |

`/status-check` alone accounts for **94,043 clicks (72%)** and **6.33M impressions (71%)**.

### 3.2 The collapse — the finding that matters

| Week ending | Clicks | Impressions | CTR | Avg position |
|---|---|---|---|---|
| 27 Aug | 15,774 | 799,660 | 1.97% | 9.03 |
| 3 Sep | 2,840 | 202,261 | 1.40% | 7.50 |
| 10 Sep | 21 | 355 | 5.92% | 5.80 |
| 17 Sep | 6 | 256 | 2.34% | 11.37 |
| 24 Sep | 20 | 725 | 2.76% | 10.27 |
| 1 Oct | 1,666 | 80,325 | 2.07% | 8.81 |
| 8 Oct | 2,656 | 159,712 | 1.66% | 8.53 |
| 15 Oct | 1,941 | 115,893 | 1.67% | 8.63 |
| 22 Oct | 48,420 | 3,456,771 | 1.40% | 9.81 |
| 29 Oct | 10,841 | 998,774 | 1.09% | 9.10 |
| 5 Nov | 9,959 | 1,097,466 | 0.91% | 8.51 |
| **12 Nov** | **31,010** | **1,662,482** | **1.87%** | **8.71** |
| **19 Nov** | **3,073** | **263,336** | **1.17%** | **8.76** |

Daily detail around the break:

```
2026-11-08   8,640 clicks   305,844 imp   2.82%   pos 8.0
2026-11-09   8,707 clicks   355,617 imp   2.45%   pos 7.2
2026-11-10   3,862 clicks   347,217 imp   1.11%   pos 8.1
2026-11-11   1,739 clicks   210,530 imp   0.83%   pos 9.2
2026-11-12     385 clicks    45,978 imp   0.84%   pos 10.1   <-- 27 commits deployed
2026-11-13     323 clicks   106,083 imp   0.30%   pos 10.2
2026-11-14     167 clicks    20,446 imp   0.82%   pos 9.4
2026-11-17     496 clicks    30,069 imp   1.65%   pos 8.3
2026-11-18     497 clicks    27,325 imp   1.82%   pos 8.2
2026-11-19   1,099 clicks    36,430 imp   3.02%   pos 8.9   <-- best CTR in 3 months
```

What the shape tells us:

- **Position is stable (7–10) throughout the collapse.** A ranking penalty removes you from results; this removed *impressions* while keeping the pages visible for the few queries still triggering them. That is a visibility/demand/index-coverage event, not a classic ranking demotion.
- **The 19 Nov numbers are encouraging:** CTR 3.02%, the highest in the window, on 36k impressions. The 16 Nov restore (`33be090`, `e242a44`) may be working. Watch the next 7–14 days.
- **The same collapse happened on 31 Aug** and recovered by late September, then rebuilt to a mid-October peak. So this is a **repeating cycle**, not a one-off. The two collapses coincide with large deploys (`ba8a9ef`, 64 files, 31 Aug; 27 commits, 12 Nov) **and** with Google's November 2026 core update (started 10 Nov). The changelog already flags this confounder honestly; the new evidence is that the pattern repeats, which weakens the "core update did it" explanation on its own.

**Diagnostics to run next (in this order, in Search Console):**
1. **Indexing → Pages**: how many URLs moved from "Indexed" to "Crawled – currently not indexed" / "Discovered – currently not indexed" on 12 Nov and 31 Aug. This distinguishes a coverage problem from a demand problem.
2. **Settings → Crawl stats**: host status, response codes, and crawl requests per day across the two collapse dates.
3. **Manual actions & Security issues**: confirm clean (the pattern is consistent with an algorithmic site-level demotion, so check but do not expect a manual action).
4. **Core Web Vitals → Mobile**: 97% of impressions are mobile. A mobile INP/CLS regression introduced by a deploy would suppress visibility disproportionately.
5. **Deploy log vs impression log**: plot commit dates against daily impressions for the last 6 months. If every large deploy precedes a collapse, stop shipping large batches and ship small, verifiable changes.

### 3.3 Position distribution and the "almost ranking" problem

| Bucket (top 1000 queries) | Queries | Impressions | Clicks | CTR |
|---|---|---|---|---|
| Average position 4.0–10.0 | 853 | 5,219,852 | 90,324 | **1.73%** |
| Average position 10.0–20.0 | 140 | 2,840,059 | 27,589 | **0.97%** |

**64.8% of all impressions sit at average position 8–10.** The site is on page one for almost everything that matters and converts almost none of it. At position 9 a healthy CTR is ~2–2.5%; this site gets 1.73% across that bucket and 0.24% on the date-query cluster (§4.2).

### 3.4 Device and country

| Device | Clicks | Impressions | CTR | Position |
|---|---|---|---|---|
| Mobile | 125,043 | 8,687,790 | 1.44% | 9.16 |
| Desktop | 3,353 | 159,141 | 2.11% | 9.29 |
| Tablet | 1,611 | 79,919 | 2.02% | 8.92 |

- **96.2% of clicks and 97.3% of impressions are mobile.** Every decision must be judged on a small phone screen: title truncation, tap targets, page weight.
- **South Africa = 99.6% of clicks** (129,516 of 130,007). Swaziland, Pakistan, Iran, US and UK are noise. Geo-targeting is already correct; there is nothing to win here.
- **Mobile CTR is 32% lower than desktop at the same average position.** That is consistent with snippet truncation on narrow screens — which the broken titles in §8 made worse.

### 3.5 Top pages (3 months)

| Page | Clicks | Impressions | CTR | Position |
|---|---|---|---|---|
| `/status-check` | 94,043 | 6,333,854 | 1.48% | 9.45 |
| `/payment-calendar` | 12,354 | 1,351,192 | 0.91% | 8.72 |
| `/` | 4,711 | 372,685 | 1.26% | 8.59 |
| `/guides/lost-phone-number` | 4,589 | 128,657 | **3.57%** | 9.19 |
| `/guides/apply-sassa-grants` | 3,650 | 133,749 | 2.73% | 8.04 |
| `/grants/srd-r370-grant` | 3,286 | 167,377 | 1.96% | 8.89 |
| `/appeals/itsaa` | 3,016 | 114,991 | 2.62% | 6.80 |
| `/guides/sassa-payment-methods` | 776 | 34,994 | 2.22% | 6.75 |
| `/guides/appeal-guide` | 627 | 71,777 | **0.87%** | 9.04 |
| `/status/appeal-pending` | 569 | 40,260 | 1.41% | 8.77 |

**`/guides/lost-phone-number` is the CTR benchmark:** 3.57% at position 9.19. It proves the audience *will* click an unofficial result at position 9 when the snippet names the exact problem. That page's title is specific and problem-shaped ("Lost or Changed Your SASSA Phone Number"). Most other pages' titles are generic.

---

## 4. Opportunity classification

### 4.1 A — Page-one keywords to improve (positions 4–10)

Ranked by impressions × CTR headroom:

| Query | Impressions | Clicks | CTR | Pos | Note |
|---|---|---|---|---|---|
| srd status check | 2,169,243 | 22,159 | 1.02% | 10.0 | The single biggest asset. Position is the constraint, not the snippet. |
| sassa status check | 368,141 | 2,713 | 0.74% | 10.3 | Worst CTR of the head terms. |
| sassa status check for srd r370 | 305,744 | 5,921 | 1.94% | 9.6 | Already converting best of the head terms — leave alone. |
| srd r350 status check | 293,628 | 4,272 | 1.45% | 9.4 | |
| 350 status check | 287,569 | 3,083 | 1.07% | 9.0 | |
| sassa status check for r350 payment date | 258,294 | 5,467 | 2.12% | 9.7 | |
| srd status check r350 | 245,462 | 4,972 | 2.03% | 8.5 | |
| sassa srd status check | 227,116 | 3,396 | 1.50% | 8.6 | |
| 370 status check | 226,932 | 2,589 | 1.14% | 9.1 | |
| srd sassa status check | 199,463 | 5,626 | 2.82% | 9.5 | Best converting head variant. |
| sassa appeal | 63,130 | 633 | 1.00% | 8.5 | Served by `/appeals/itsaa` (2.62%) and `/guides/appeal-guide` (0.87%) — see §7. |
| sassa apply 370 online application 2026 | 42,589 | 916 | 2.15% | 6.6 | Already position 6.6; closest to the top-6 goal. |

### 4.2 B — The date-query cluster (the clearest, most fixable gap)

Nine queries, **~545,000 impressions, ~1,331 clicks, 0.24% CTR**:

| Query | Impressions | Clicks | CTR | Pos |
|---|---|---|---|---|
| sassa payment dates for november 2026 | 152,523 | 582 | 0.38% | 8.1 |
| sassa november 2026 srd dates | 111,817 | 138 | 0.12% | 10.3 |
| sassa september 2026 grant dates | 70,881 | 302 | 0.43% | 8.1 |
| sassa payment dates for september 2026 | 49,148 | 103 | 0.21% | 8.7 |
| sassa grant schedule september 2026 | 45,300 | 98 | 0.22% | 8.6 |
| sassa december 2026 payment dates | 43,615 | 52 | 0.12% | 10.6 |
| september 2026 sassa older person grants | 29,204 | 22 | 0.08% | 11.6 |
| sassa older person grants september 2026 | 24,610 | 22 | 0.09% | 10.8 |
| sassa november srd grant dates 2026 | 18,287 | 12 | 0.07% | 10.5 |

0.24% at position 8–10 is not a normal CTR curve — it is a **mismatch**. The most likely cause (inferred, since the export has no query–page pairs): these queries are landing on a page whose snippet does not name the month. The dedicated month pages exist (`/dates/september-2026`, `/dates/november-2026`, `/dates/december-2026`) but `/dates/december-2026` received only **1,126 impressions** in the whole quarter, while "sassa december 2026 payment dates" alone generated **43,615**. Google is choosing the catch-all `/payment-calendar` for month-specific demand.

Two of those pages made it worse: `/dates/november-2026` was titled **"SASSA November 2026 Dates: Election Clash"** — which never contains the words "payment dates" that 152k people typed — and `/payment-calendar` was rendering **"SASSA Payment Dates November 2026 | Full | SASSA Help Hub"** after a truncation bug cut "Full Grant Calendar" in half. Both are fixed (§8).

### 4.3 C — Most valuable keywords (demand × relevance × attainability)

| Rank | Query | Why |
|---|---|---|
| 1 | `srd status check` | 2.17M impressions, already position 10.0. A 3-position gain is worth more than every other recommendation combined. |
| 2 | `sassa payment dates for november 2026` | 152k impressions, position 8.1, and the intent is perfectly served by an existing page. Pure snippet/architecture fix. |
| 3 | `sassa status check` | 368k impressions at 0.74% — the worst-converting head term and the highest-CTR headroom. |
| 4 | `sassa appeal` | 63k impressions; two competing pages (§7). |
| 5 | `srd status check using id number` | 61k impressions, **3.19% CTR**, position 9.2 — proves specific, problem-shaped phrasing converts. |
| 6 | `srd status check balance` | 39.5k impressions, 2.50% CTR, position 9.2. A distinct intent ("balance") with no dedicated page. |
| 7 | `sassa apply 370 online application 2026` | 42.6k impressions at position 6.6 — already inside the target band. |

### 4.4 D — Keyword gaps (verified, not estimated)

Because no keyword-tool access exists here, "gaps" are derived from **competitor on-page structure I fetched directly**, not from volume data. Each is a topic a competitor covers prominently and SASSA Help Hub either lacks or buries:

| Gap | Evidence | SASSA Help Hub status |
|---|---|---|
| "Expected timeline to receive payment via different banks" | `vsrd.co.za` has this as a dedicated H2 | No dedicated bank-by-bank timing page; scattered across `/guides/sassa-payment-methods` |
| "Why is the SRD status check not working today?" | `vsrd.co.za` dedicated H2 | Covered inside `/status-check` FAQ, not as a page or heading target |
| "What you need before checking your status" | `srd-check.com` dedicated H2 | Not a distinct section |
| "How and where to collect your SASSA payment" | `sassa-status.web.za` dedicated H2 | Exists as `/sassa-retail-collection-points` (10 impressions in 90 days — effectively invisible) |
| "SRD status balance" | 39.5k impressions in GSC, 2.50% CTR | No page; the query is served incidentally |
| Grant comparison / "which grant am I eligible for" | `sassagrants.co.za` is built around this | `/guides/grant-comparison-overview` has 212 impressions; `/tools/means-test-calculator` has 87 |

**Recommendation:** do not build six new pages. Two of these gaps are worth a page each (`bank-by-bank payment timing`, `SRD status balance`), and both should be sections on existing high-authority pages first.

---

## 5. Competitive landscape (verified observations only)

Fetched directly on 22 Nov 2026. **No traffic, keyword-count, or difficulty figures are included because no tool providing them was available — I will not invent them.**

| Site | `<title>` | Words (home) | H2/H3 | FAQ schema | HowTo schema |
|---|---|---|---|---|---|
| **sassahelphub.co.za** (ours) | SASSA Help Hub — 2026 Payment Dates, SRD R370 Status Check | 4,210 (`/status-check`) | 12 / 42 | Yes | Yes |
| srd-check.com | SRD Sassa Status Check for R370 Payment Dates for 2026 | **5,867** | 24 / 51 | Yes | Yes |
| sassa-status.web.za | SASSA Status Check - SRD / R370 Payment Dates 2026 | 4,533 | 9 / 35 | No | No |
| vsrd.co.za | SASSA Status Check 2026 – SRD R370 Status Payment Dates | 3,505 | 11 / 16 | Yes | No |
| sassagrants.co.za | SASSA Grants - Guides, Status Check and Payment Dates | 1,212 | 8 / 8 | No | No |
| grantcare.co.za | SASSA Payment Dates December 2026 & Grant Help \| GrantCare | 850 | 8 / 9 | Yes | No |

**What the leaders do that we do not:**

1. **They put the exact query string in the title, in order.** `srd-check.com` leads with "SRD Sassa Status Check for R370 Payment Dates for 2026" — every head-term token, in query order. Ours leads with "SASSA SRD Status Check November 2026", which inserts "SASSA" before the query and drops "R370" and "Payment Dates".
2. **They name the current month in the description, not just the title.** `sassa-status.web.za`: "Check your SASSA SRD R370 status in seconds for November 2026." Ours does this too — this is a strength to keep.
3. **`grantcare.co.za` is the only competitor with a December-first title** (fetched 22 Nov). It is already targeting next month's demand. We are still on November. See §9, item 1 — this is the most time-sensitive gap in the whole report.
4. **`vsrd.co.za` and `srd-check.com` both structure around the *problem* ("Why is my status not working?", "Why is my payment missing?") rather than around the *grant*.** Our H2s are grant-shaped. `/guides/lost-phone-number` is our one problem-shaped page and it has the best CTR on the site (3.57%) — that is the pattern to copy.

---

## 6. Cannibalisation findings

Detected from the query set + page inventory (no query–page pairs available, so these are ranked by likelihood, not asserted):

| Cluster | Competing URLs | Recommendation |
|---|---|---|
| `sassa appeal` (63k imp, 1.00%) | `/appeals/itsaa` (2.62%, pos 6.8), `/guides/appeal-guide` (0.87%, pos 9.0), `/appeals/appeal-timeline`, `/appeals/appeal-status-check`, `/appeals/how-to-appeal`, `/appeals/reconsideration` | **`/appeals/itsaa` should own it.** It already ranks best. `/guides/appeal-guide` should be rewritten to target the *process* ("how to appeal step by step") and link up to `/appeals/itsaa` as the portal page. |
| `sassa status check` vs `srd status check` | `/status-check` targets both in one title | Keep as one page — the intents are the same job. Do not split. |
| Month payment dates | `/payment-calendar` (1.35M imp) vs `/dates/[month-year]` (≤1,126 imp each) | **`/dates/[month-year]` should own month-specific queries; `/payment-calendar` should own "sassa payment dates 2026/2027" and "sassa payment calendar".** Fix the titles so each month page names its month explicitly, and link every month page from the calendar with month-name anchor text. |
| `sassa september 2026 grant dates` etc. | Past months still generate ~215k impressions | Correct behaviour: archive pages should say "(Archive)" in the title and lead with the actual dates. `/updates/update-2026-036` does this well ("SASSA September 2026 Dates (Archive)"); `/dates/september-2026` does not. |
| `sassa grant amounts` | `/guides/grant-amounts-history` (30 clicks / 5,685 imp, 0.53%) vs `/grants/*` pages | Amounts belong on the grant pages; the history page should own "grant increases 2020–2026" only. |
| SRD grant | `/grants/srd-r370-grant` vs `/how-much-is-srd-grant` vs `/status-check` | Three pages, one intent cluster. `/how-much-is-srd-grant` (2,996 imp) is too thin to justify a URL; fold it into the grant page and 301. |

---

## 7. Changes implemented

All changes are on-page/metadata only. **No URL, canonical, redirect, robots directive, sitemap rule, AdSense code or body copy on `/status-check` was touched** — the 16 Nov recovery is left intact and verified byte-for-byte.

### 7.1 Root cause fixed: the title truncation bug (`src/lib/seo.ts`)

`clampTitle()` trimmed every title to **43 characters** so that `" | SASSA Help Hub"` (17 chars) would fit inside 60. When a title had to be cut it simply dropped the last word, producing fragments:

| Before (live) | After |
|---|---|
| `SASSA Payment Dates November 2026 \| Full \| SASSA Help Hub` | `SASSA Payment Dates November 2026 \| Full Grant Calendar` |
| `SASSA Grant Eligibility Checker — Do \| SASSA Help Hub` | `SASSA Grant Eligibility Checker — Do I Qualify?` |
| `SASSA Status: 'Alternative Income \| SASSA Help Hub` | `SASSA Status: 'Alternative Income Detected' — What It Means & How to Appeal` |
| `SASSA Decline Reason: 'Government Payroll \| SASSA Help Hub` | `SASSA Decline Reason: 'Government Payroll Registered' — What It Means & How to Fix` |
| `SASSA Office Locator — Find Offices Near \| SASSA Help Hub` | `SASSA Office Locator — Find Offices Near You` |
| `How to Reinstate a Lapsed or Suspended \| SASSA Help Hub` | `How to Reinstate a Lapsed or Suspended Grant` |

The fix has three parts:

1. **Shape the title to the full 60 characters first, then append the brand only if it still fits.** The brand suffix now disappears on long titles instead of mutilating them. (Google shows the site name separately above the title in mobile results, so a suffix is redundant weight on a 96%-mobile audience.)
2. **Prefer a natural separator (`|`, `—`, `–`, `:`) when a cut is unavoidable**, so the retained prefix is a complete phrase.
3. **Never cut inside a quote.** If the cut would leave an unclosed quote, fall back to the text before it (or keep the original intact).

### 7.2 Pages whose titles bypassed `buildMetadata` (8 files)

`/grants/[slug]`, `/guides/[id]`, `/status/[slug]`, `/decline-reason/[slug]`, `/appeals/[step]`, `/banking/[slug]`, `/province/[slug]`, `/sassa-offices/[province]`, `/sassa-offices/[province]/[city]`, `/updates/[id]` each called `clampTitle()` directly and then relied on the layout template to append the brand — so they kept the 43-character ceiling. All now render an absolute title shaped to 60 characters.

**Result:** 27 malformed titles → **0**. 0 duplicate titles across 261 pages.

### 7.3 November sprint pages

| File | Change |
|---|---|
| `src/app/dates/[month-year]/page.tsx` | Title + H1 for November changed from **"SASSA November 2026 Dates: Election Clash"** to **"SASSA Payment Dates November 2026"** — it now contains the words 152,523 people actually searched. The election explanation is retained as an H2 lower on the page. |
| `src/app/dates/[month-year]/page.tsx` | Meta description now leads with the four permanent-grant dates and the SRD dates. |
| `src/app/dates/[month-year]/page.tsx` | **Factual fix:** the November page said SRD R370's "exact date announced after mid-month". SASSA has confirmed **23 and 25 November 2026**. The page now says so, and states they are batch-processing dates, not a guarantee of payment on both days. |
| `src/app/payment-calendar/page.tsx` | Description rewritten to fit 160 chars naturally and lead with the November dates (previously truncated to 102 chars, losing the SRD dates entirely). |

### 7.4 Content fixes

| File | Change |
|---|---|
| `public/data/grants/srd-r370-grant.json` | Description was 270 chars and truncated to a 93-char fragment in SERPs ("Comprehensive breakdown… R370/month."). Rewritten to 150 chars at source (134 rendered, with the `{{srd_grant_amount}}` placeholder resolved to R370), covering eligibility, application, documents, the monthly amount, payment dates and declines. This page has **167,377 impressions**. |
| `public/data/grants/old-age-pension.json` | Title was literally `SASSA Old Age Grant 2026: Amount` (32, truncated at source) → `SASSA Old Age Grant 2026: Amount & Eligibility` (46). |
| `public/data/grants/foster-child-grant.json` | `SASSA Foster Child Grant 2026: Eligibility, Amount & Application Guide` (70) → `SASSA Foster Child Grant 2026: Amount & How to Apply` (52). |
| `public/data/guides.json` | `SASSA Grant Documents Checklist: What You Need for Every Grant Type 2026` (72) → `SASSA Grant Documents Checklist 2026: What You Need` (51). |
| `src/app/glossary/page.tsx` | `…: Complete Guide to Grant Terms & Definitions 2026` (68, rendered as "…Complete") → `SASSA Glossary: Grant Terms Explained 2026`. |
| `src/app/status/page.tsx` | `…: Complete Guide to Every Status` (rendered as "…Complete") → `SASSA Grant Status Meanings Explained`. |
| `src/app/province/[slug]/page.tsx` | `…: Eligibility & How to Apply` (61 chars, cut to "…Eligibility") → `…: Eligibility Guide`. |

### 7.5 Mobile performance (2026-11-23)

Not an SEO change, but it is the same fight: 96.2% of this audience is on a phone,
and PageSpeed was 47 on mobile against 99 on desktop. The gap was entirely our own
assets plus third-party scripts.

Measured with Lighthouse v12, mobile, median of three runs against a local
production build. Baseline is the production Lighthouse run; the environments are
not identical, so read the delta as directional, not exact.

| Metric | Baseline (prod) | After (local, median) |
|---|---|---|
| Performance | 47 | **74** |
| LCP | 8.3 s | 3.69 s |
| Total Blocking Time | 590 ms | 590 ms |
| Speed Index | 12.3 s | 2.69 s |
| Time to Interactive | 18.8 s | 7.12 s |
| Page weight | 3,565 KB | ~1,035 KB |
| Desktop score | 99 | 99 |

| Change | Why |
|---|---|
| `favicon-{32,48,180,192,512}.png` from `logo.png`; `icons` no longer points at `/logo.png` | Every page downloaded 511 KB to draw a 16px tab icon. |
| 900w/1600w WebP + JPEG hero variants; `<picture>`, only current + next slide mounted, slide 0 `fetchPriority="high"` | Four full-size JPEGs (~510 KB) downloaded on first paint. |
| `preload()` for the LCP image | Puts the hero in `<head>` instead of the streamed body. |
| Removed two animated `blur-3xl` circles and the full-screen `bg-shimmer` | Continuous re-rasterisation of a large blurred layer; invisible at 5% opacity. |
| AdSense + GA4 `afterInteractive` → `lazyOnload` | Ads still render on every page, just after the content paints. |
| Navbar logo → 6.9 KB `<img>`; NextUI `Dropdown` → CSS hover; `AlertBanner` → plain Tailwind | Each was pulling framer-motion and the react-aria overlay stack into every page. |
| `experimental.optimizePackageImports` for NextUI, react-icons, date-fns | Barrel-file imports were dragging unused modules into the client graph. |

**Why it stops at 74, not 90.** The page still ships ~862 KB of raw JS
(react-dom ~384 KB, NextUI ~211 KB, framer-motion ~77 KB) and AdSense adds about
450 ms of blocking time on a 4×-throttled phone. With AdSense and GA4 blocked the
page scores **83** — that is the page's own ceiling. Reaching 90+ needs a
NextUI → Tailwind migration (framer-motion is pulled by `NextUIProvider`, the
navbar and Button's ripple, so removing one component does not help) and/or
loading ads only after interaction. Both are revenue/product decisions and were
left to the owner rather than taken unilaterally.

**LCP note for future sessions:** observed LCP is 941 ms and the hero image loads
in ~46 ms. The 3.7 s simulation penalises main-thread JS that runs *before* first
paint. It is a CPU problem, not a network one — hence desktop 99.

---

## 8. Validation

| Check | Result |
|---|---|
| `npm run build` | **Pass.** 261 pages prerendered, 0 type errors. |
| `npm run lint` | **Pass.** 0 errors, 84 warnings (all pre-existing `no-explicit-any`). |
| `npm test` | **Pass.** 3/3. |
| `npm run validate:content` | **Pass.** 0 errors, 1 warning (`september-2026` forecast `lastVerified` is 61 days old — expected, the month has passed). |
| Title length | **0 of 261 pages over 62 characters.** |
| Duplicate titles | **0.** |
| `/status-check` byte-identical | **Verified.** `<title>` = `SASSA SRD Status Check November 2026 \| SASSA Help Hub` (53 chars), description 154 chars — identical to the 16 Nov restore. |
| Canonical / robots | Verified live: all four host+protocol variants 301 to `https://www.…`; every sitemap URL returns 200; 404s return 404; no `X-Robots-Tag`; no `noindex` on indexable pages. |
| Sitemap | 196 URLs, all 200. |
| Internal links | 84 links on `/status-check`, all resolving to 200. |

---

## 9. Remaining work, ranked

Scored 1–5 (impact, confidence) and S/M/L (effort).

| # | Action | Impact | Confidence | Effort | When |
|---|---|---|---|---|---|
| 1 | ~~**Make `/payment-calendar` and `/dates/*` roll to December on 1 Dec.**~~ **Done 25 Nov** — the calendar now derives its month from the forecast data and rolls itself; `/dates/*` titles use search word order; all six grant guides moved to the December cycle. See `docs/SEO_CHANGELOG.md` (2026-11-25). | 5 | 5 | S | **Done** |
| 2 | **Run the Search Console coverage diagnosis in §3.2.** Nothing else matters if visibility collapses again. | 5 | 4 | S | **This week** |
| 3 | **Ship in small batches, one change type per deploy.** Both collapses follow large multi-file deploys. Add a post-deploy check: 24h after deploy, compare GSC impressions to the previous 7-day average. | 5 | 4 | S | Ongoing |
| 4 | **Give `/dates/[month-year]` pages month-name anchors from `/payment-calendar`** ("September 2026 dates", "December 2026 dates") and from `/status-check`'s payment-dates section. Currently the month pages get ≤1,126 impressions each while their queries generate 545k. | 4 | 4 | S | This week |
| 5 | **Archive-label past months.** `/dates/september-2026` should read "(Archive)" and lead with the actual dates, matching `/updates/update-2026-036`. | 3 | 5 | S | This week |
| 6 | **Test a head-term title on `/status-check` — one variable, one page, with a measured rollback.** Current: `SASSA SRD Status Check November 2026 \| SASSA Help Hub`. Candidate: `SRD Status Check: R370 Payment Dates November 2026`. Rationale: matches `srd-check.com`'s winning pattern (query string first, R370 + payment dates included). **Do not bundle this with any other change**, given the 12 Nov history. | 4 | 3 | S | After §2 is clean |
| 7 | **Resolve the `sassa appeal` split** (§6): make `/appeals/itsaa` the owner, retarget `/guides/appeal-guide` to the step-by-step process. | 3 | 4 | M | December |
| 8 | **Add two gap pages**, both as sections on existing pages first: bank-by-bank payment timing (vsrd's strongest H2) and "SRD status balance" (39.5k impressions, 2.50% CTR, no page). | 3 | 3 | M | December |
| 9 | **Fix 24 descriptions that end mid-clause** (they are 132–159 chars at source, so the clamp never runs). Cosmetic but visible on mobile. | 2 | 5 | M | December |
| 10 | **Earn links.** Nothing in this report creates authority. The site has 0 branded search demand (2 branded queries out of 1,000) and competes against the official portal. Without citations from SA news/community sources, position 8–10 is the ceiling. | 5 | 3 | L | Q1 2027 |

---

## 10. Expected impact and measurement plan

### What these changes can and cannot do

- **They can** recover clicks at the current position: the date cluster moving from 0.24% to ~1.5% CTR is **+6,900 clicks/quarter** on impressions already earned. The broken-title pages (1.35M impressions on `/payment-calendar` alone) have similar headroom.
- **They cannot** move `srd status check` from position 10 to position 6. That requires authority and stability, not snippets. Be sceptical of any plan that promises it from on-page work alone.

### Realistic ceiling at current positions

If the 853 queries at average position 4–10 reached a 2.5% CTR (still conservative for position 8–9), that bucket alone would produce **130,500 clicks per quarter instead of 90,324** — **+40,000 clicks/quarter**, with no ranking change. Half of that is a credible outcome from the fixes in §7; the rest needs the pages to stay visible.

### Measurement plan

| Window | Metric | Pass condition |
|---|---|---|
| 24h after each deploy | GSC impressions vs prior 7-day average | No drop >20% |
| 7 days | `/dates/november-2026` impressions; date-query CTR | Impressions rising; CTR >1% |
| 14 days | `/status-check` CTR at stable position | ≥2.0% |
| 28 days | Total clicks vs the 6–12 Nov baseline (31,010/wk) | ≥50% recovered |
| 28 days | Queries at position 4–10 with CTR <1% | Down from 853-bucket baseline |
| 90 days (to Feb 2027) | Position distribution | Median position ≤8.0 |

**Do not claim a ranking improvement until Search Console shows it.** This report records changes made and the evidence behind them; it records no ranking result.

---

## 11. Honest verdict on the January 2027 target

"Top 6 by January 2027" is **not achievable as a blanket target** on the current trajectory, and it is worth saying so plainly:

- The head terms sit at position 9–10 against the official SASSA portal, gov.za and established competitors. Moving three positions on a YMYL query with no brand demand and no link profile is a 6–12 month project, not a 6-week one.
- The site lost 90% of its visibility **twelve days ago**. Until that stops recurring, any ranking gain is provisional.
- What *is* achievable by January 2027: **doubling clicks at the current position** through the snippet and date-architecture fixes above, and **holding page-one positions through a December cycle without a collapse**. That is a better outcome than a top-6 claim that cannot be verified.

The realistic path to top 6 is: stabilise deploys → fix coverage → convert position 8–10 into clicks → earn 10–20 real citations from SA news, community and government-adjacent sources → then compete for position 5–6 in Q2 2027.

---

## Appendix — files changed

```
src/lib/seo.ts                              title shaping + brand-suffix logic
src/app/payment-calendar/page.tsx            self-rolling month (title/desc/H1/FAQ from data)
src/app/dates/[month-year]/page.tsx          November title/H1/description + SRD fact fix;
                                             all months use "SASSA Payment Dates {month}"
public/data/grants/old-age-pension.json      December payment + FAQ + related link
public/data/grants/disability-grant.json     December payment
public/data/grants/foster-child-grant.json   December payment
public/data/grants/care-dependency-grant.json December payment
public/data/grants/war-veterans-grant.json   December payment
public/data/grants/srd-r370-grant.json       December payment section + FAQ
src/app/payment-calendar/page.tsx            description
src/app/glossary/page.tsx                    title
src/app/status/page.tsx                      title
src/app/province/[slug]/page.tsx             title template + absolute title
src/app/grants/[slug]/page.tsx               absolute title
src/app/guides/[id]/page.tsx                 absolute title
src/app/status/[slug]/page.tsx               absolute title
src/app/decline-reason/[slug]/page.tsx       absolute title
src/app/appeals/[step]/page.tsx              absolute title
src/app/banking/[slug]/page.tsx              absolute title
src/app/sassa-offices/[province]/page.tsx    absolute title
src/app/sassa-offices/[province]/[city]/page.tsx  absolute title
src/app/updates/[id]/page.tsx                absolute title
public/data/grants/srd-r370-grant.json       description
public/data/grants/old-age-pension.json      title
public/data/grants/foster-child-grant.json   title
public/data/guides.json                      document-checklist title
```
