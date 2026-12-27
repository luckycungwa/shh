# SEO changelog

A short record of on-site changes made for search visibility, so future sessions can
see what changed, why, and what the numbers looked like at the time. Nothing here
records a ranking result — only the change made and the evidence behind it.

## 2026-11-16 — /status-check: restore last-known-ranking version (PR 1)

- **Commits:** `33be090` (page restore), `e242a44` (metadata restored byte-for-byte)
- **Reason:** the page lost almost all impressions within 24h of the 12 Nov deploy.
  Restore the page body and the title/description that were live while it ranked,
  without touching anything else.
- **Baseline (Google Search Console, page filter `/status-check`, 3 months):**
  92.6k clicks, 6.31M impressions, average position 9.44. 87.7k of those clicks were
  mobile. ~90% of impressions sat at position 8–10.
- **Burst 1:** 17–30 Aug 2026 (~125k then ~93k weekly impressions), then near zero from
  31 Aug — the day `ba8a9ef` landed (64 files: status-check page, layout, sitemap, navbar).
- **Burst 2:** 17 Oct – 11 Nov 2026 (up to 14.5k clicks/day, 1.0–2.5M weekly impressions,
  position 8–10). Collapse from 12 Nov: impressions 125,865 (11 Nov) → 10,792 → 4,380 →
  617 (14 Nov); average position 9.3 → 19.5. 27 commits landed on 12 Nov, including build
  fixes `a5445ea`, `7dee7f6`, `56769bd`, the title/description rewrite (`8393ef0`,
  `a5b6ade`), and a body restructure from `0df0f16` onward.
- **Confounder:** Google's November 2026 core update started 10 Nov and may run to ~24 Nov.
  The cause is not established; this is a controlled recovery attempt, not a proven fix.
- **Change:**
  - `src/app/status-check/page.tsx` restored to `257830c~1` (the version live before the
    12 Nov commits), including the "Checked your status? Now find your situation." section.
  - Metadata is byte-identical to what was live before 12 Nov. The source strings are
    the original ones, unchanged, with `noTemplate` removed so `clampTitle` +
    the root layout's `%s | SASSA Help Hub` template produce the same strings again
    (verified by building `257830c~1` in a scratch worktree and diffing the bytes).
  - `<title>` — **12 Nov (collapsed):** `SASSA SRD Status Check November 2026 | R370 & Pay Day`
    (53 chars) → **now, as before 12 Nov:** `SASSA SRD Status Check November 2026 | SASSA Help Hub`
    (53 chars; `clampTitle` keeps `SASSA SRD Status Check November 2026` and the layout
    appends the brand).
  - `<meta name="description">` — **12 Nov:** `Check your SASSA SRD R370 status for November
    2026. See what Approved, Pending or Declined means, fix common problems and check your
    Pay Day.` (141) → **now, as before 12 Nov:** `Check your SASSA SRD status for November
    2026 with your ID number. Step-by-step guide for R370 approval, biometrics, bank
    verification, and payment dates.` (154, `clampDescription` drops the final sentence
    "Free independent help." at the sentence boundary).
  - `og:title` / `og:description` also match the pre-12 Nov output (36 and 154 chars).
  - Kept: JSON-LD, `revalidate = 900`, canonical, all data sources (`payment-schedule-forecast.json`),
    and the two NextStepCard links from `001163f` (`/guides/lost-phone-number`,
    `/guides/bank-details-pending-fix` — both verified 200).
- **Not changed:** ads/AdSense, `ads.txt`, `robots.txt`, canonical logic, `middleware.ts`,
  redirects, sitemap logic, and every other page.
- **Verified:** `npm run build` and `npm run lint` pass (0 errors, 85 pre-existing warnings);
  `/status-check` renders the title/description/og strings above byte-for-byte against the
  `257830c~1` build, canonical `https://www.sassahelphub.co.za/status-check`, robots
  `index, follow`; all 44 internal links on the page return 200 with no redirect;
  no month overflows (rendered titles run 48–54 chars, descriptions 149–155).


## 2026-12-09 — Dec/Jan recovery: authorship, month pages, two updates, sitemap lastmod

- **Phase 1 (authorship/trust):** single `AUTHOR_CONFIG` (Lucky Cungwa, Founder & Editor,
  publisher 44Tag Studios); root layout author/publisher updated; honest `/authors`,
  `/about`, `/editorial-policy` copy (no invented credentials); Person + Organization JSON-LD;
  `sameAs` left empty until real profile URLs are supplied. Byline and source block on
  `/updates/[id]` now use each post's own sources instead of two hard-coded portals.
- **Phase 3 (December/January pages):** `/payment-calendar` title and H1 now lead with
  "December 2026 & January 2027" (was "December 2026"); it links every `/dates/[month]` page.
  `/dates/december-2026` and `/dates/january-2027` gained a "Recent SRD R370 payment windows"
  table built only from our own confirmed data (23 & 25 Sep, 22 & 23 Oct, 23 & 25 Nov) — no
  predicted SRD date; unannounced months still show TBA. Homepage H1 changed from
  "Navigate SASSA with Clarity" to "SASSA SRD status check & payment dates".
  `/status-check` not touched.
- **Phase 4 (two original updates, descriptive slugs):**
  `/updates/sassa-festive-office-closures-2026` (SASSA offices close 28 Dec 2026, reopen
  4 Jan 2027) and `/updates/sassa-january-2027-payment-dates` (5–8 Jan 2027), sourced from
  the DSD News report of 30 November 2026 plus the SASSA 2026/2027 schedule. No numeric slugs
  were created, so no redirects were needed for these.
- **Phase 6 (sitemap lastmod hygiene):** static/tool pages now derive `lastmod` from
  evergreen data only (guides, grants, FAQs, payment schedule), so publishing a news update
  no longer bumps `/status-check`, `/payment-calendar` or `/`. `/updates` keeps the newest
  update date. Sitemap now 198 URLs.
- **Docs:** `docs/seo/2026-12-09-decline-diagnosis.md` (Phase 0),
  `docs/seo/2026-12-09-content-pruning-table.md` (Phase 5, proposal pending owner approval),
  `docs/seo/2026-12-09-phase6-technical-checklist.md`.
- **Still held:** all `/status-check` title/meta/body changes until 15 December 2026
  (7-day rule; last change 8 Dec). Phase 2 metadata test ships then, one change at a time.
- **Verified:** `npx tsc --noEmit` clean; `npm run validate:content` 0 errors (2 stale
  Sep/Oct governance warnings); `npm run build` succeeds; JSON-LD parses on every touched page;
  canonicals/robots self-referencing on www; no `/status-check` edits.


## 2026-12-09 — Phase 5 prune: 11 redirects + 1 noindex (owner-approved)

- **Approved by owner on 9 December 2026.** Nothing else changed except the rows below.
- **301s added** to `next.config.js` and `REDIRECTED_UPDATE_IDS` (`src/lib/updates.ts`):
  - `/updates/update-2026-036` → `/dates/september-2026`
  - `/updates/update-2026-037` → `/dates/september-2026`
  - `/updates/update-2026-038` → `/dates/october-2026`
  - `/updates/update-2026-november-dates-confirmed` → `/dates/november-2026`
  - `/updates/update-2026-november-review` → `/dates/november-2026`
  - `/updates/update-2026-012` → `/payment-calendar`
  - `/updates/update-2026-003` → `/guides/official-sassa-portal-guide`
  - `/updates/update-2026-011` → `/guides/bank-details-pending-fix`
  - `/updates/update-2026-010` → `/guides/grant-verification-process`
  - `/updates/update-2026-023` → `/decline-reason/income-source-detected`
  - `/updates/update-2026-020` → `/guides/appeal-guide`
- **Noindex:** `update-2026-034` (`/updates/update-2026-034`) now `robots: noindex, follow`
  and is delisted from the /updates hub and sitemap. It stays reachable.
- **Already noindex (unchanged):** 023, 024, 028, 029 were already `noindex: true`; the two
  "cross-link" posts (016 → /guides/stokvel-e-wallet, 024 → /guides/grant-comparison-overview)
  already contained the suggested internal links, so no content edits were needed.
- **Facts check:** every destination exists and already carries the retired facts — checked the
  specific dates on the September/October/November month pages and the guide/decline targets
  before redirecting.
- **Verified:** `npx tsc --noEmit` clean; `npm run validate:content` 0 errors (2 stale
  Sep/Oct governance warnings); `npm run build` succeeds; all 11 sources return 301 in
  `.next/routes-manifest.json`; sitemap 198 → 187 URLs, no duplicate `<loc>`; /updates hub
  delists all 12; `/status-check` untouched.
- **Note:** the DNS/apex-www item is being handled by the owner outside this repo.


## 2026-12-09 — December 2026 SRD R370 dates confirmed (21–23 December)

Owner supplied the dates from SASSA's December 2026 SRD announcement. Published on the evergreen
pages that own the query (no new thin news post — see the Phase 5 prune the same day).

**Data:** `public/data/payment-schedule-forecast.json` — `december-2026.srd` moved from
`status: "projected"` / `date: "TBC"` to `status: "confirmed"`, `date: 2026-12-21`,
`endDate: 2026-12-23`, `day: "Monday 21, Tuesday 22 & Wednesday 23 December"`.
`governance.lastVerified` 2026-11-12 → **2026-12-09**; note now states these are
batch-processing dates and the personal Pay Day on srd.sassa.gov.za can differ.

| URL | Before | After |
| --- | --- | --- |
| `/dates/december-2026` title | SASSA December 2026 Grant Payment Dates \| SASSA Help Hub | SASSA December 2026 Payments: SRD 21–23 Dec \| SASSA Help Hub |
| `/dates/december-2026` meta | …Fourth day 7 Dec, SRD R370 not yet announced. | …Fourth day 7 Dec, SRD R370 21, 22 & 23 December. |
| `/dates/december-2026` H1 | SASSA December 2026 Grant Payment Dates | SASSA December 2026 Payment Dates: SRD 21–23 Dec |
| `/payment-calendar` title | SASSA Payment Dates December 2026 & January 2027 \| SRD R370 | *(unchanged)* |
| `/payment-calendar` meta | SASSA payment dates for December 2026 and January 2027: Older Persons, Disability, Children's and SRD R370, plus the full 2026/2027 grant calendar. SRD R370 dates are announced monthly. | SRD R370 21, 22 & 23 December. SASSA payment dates for December 2026 and January 2027, with the full 2026/2027 grant calendar. |
| `/payment-calendar` H1 | SASSA Payment Dates: December 2026 & January 2027 | *(unchanged)* |
| `/` (home) | "The SRD R370 payment date for December is announced later in the month" | "SASSA has confirmed the SRD R370 payment dates of Monday 21, Tuesday 22 & Wednesday 23 December." |
| `/updates/sassa-festive-office-closures-2026` | FAQ: "December grants were paid from 2 December 2026, and January grants start on 5 January 2027…" | FAQ now adds: "SASSA's December SRD R370 payments run from 21 to 23 December, all before offices close." Title/meta/H1 unchanged. |

- Body headings unchanged on every URL above.
- `/dates/december-2026` FAQ answer no longer says confirmed SRD payments land "in the last week
  of the month" (false for a 21–23 December window); it now names the confirmed days.
- `/status-check` **not touched** — still held to 15 December.
- Verified: `npx tsc --noEmit` clean, `npm run validate:content` 0 errors (2 stale Sep/Oct
  governance warnings), `npm run build` succeeds. Rendered titles are 60/59 characters, in range.
- **Source note:** no published SASSA/DSD article was live for these dates when this shipped
  (DSD News' newest SASSA item is the Meyerton reopening, 9 Dec). The governance block attributes
  the dates to SASSA's December 2026 announcement and points at sassa.gov.za; a direct statement
  link should be added to `sourceURL` if the owner has one.

## 2026-12-10 — New page: `/guides/srd-r350-vs-r370` (competitor gap, item 2 of 9)

Both `srdstatustool.co.za` and `checkgrantstatus.co.za` target "R350 vs R370" with a dedicated page
(`guides/srd-r350-to-r370`, `sassa-r350-vs-r370`). We had no page for it — only a FAQ answer buried
on `/how-much-is-srd-grant`. Built one page that answers the query directly and carries the numbers
we already publish elsewhere, so nothing new had to be sourced.

| URL | Before | After |
| --- | --- | --- |
| `/guides/srd-r350-vs-r370` | 404 — did not exist | **New.** Title `SASSA R350 vs R370: What You Get Paid \| SASSA Help Hub` (54) |
| `/guides/srd-r350-vs-r370` meta | — | `SASSA pays R370, not R350. R350 has not been paid since March 2024. What changed, why old pages still say R350, and how to check your own amount.` (145) |
| `/guides/srd-r350-vs-r370` H1 | — | SASSA R350 vs R370: What You Get Paid |
| `/guides/srd-r350-vs-r370` canonical | — | `https://www.sassahelphub.co.za/guides/srd-r350-vs-r370` |

**Content:** 1,479 words / 7 sections — the short answer, when R350 was correct, the April 2024
change, why "R350" still appears everywhere (out-of-date pages, scraped pages, scam pages), why the
R624 limit is a different number from the R370 amount, why a payment can be less than R370, and how
to confirm your own amount and Pay Day. 7 FAQs. Author Lucky Cungwa, `lastUpdated` 2026-12-10.

**Facts check:** no new figure introduced. R370 since April 2024, R350 from May 2020 to March 2024,
and the R624 monthly income limit all come from `canonical-facts.json` (`srd_grant_amount`,
`srd_income_limit`) and match `/guides/grant-amounts-history`. No increase is claimed or predicted;
the page says an increase is only real if Treasury/SASSA announces it, which matches the existing
"do not believe claims of a pending SRD increase" wording on the amounts guide.

**Link check:** 41 internal links render; every one resolves to a page in the sitemap except the
static asset references and `/search`, which exists and is `noindex` by design. Outbound: status
check, how-much, grant-amounts-history, micro-business-srd, `/grants/srd-r370-grant`,
`/payment-calendar`.

**Schema:** page inherits the standard guide stack — `HowTo` + `HowToStep`, `FAQPage`, `Person`,
`BreadcrumbList`, `Organization`, `WebSite`. No new schema type added.

**Inbound links added (so it is not an orphan):**
- `/how-much-is-srd-grant` — body button "R350 vs R370: what changed" under "Where Does the R370
  Amount Come From?", plus a next-step card.
- `/guides/grant-amounts-history` — first entry in `relatedLinks`.

**Also fixed on `/how-much-is-srd-grant` (same commit, accuracy only):**
- Body said the SRD is processed "in a batch window in the last week of the month" — false for
  December 2026 (21–23 December). Now: "a batch window that it announces each month (for December
  2026, 21 to 23 December)".
- `lastUpdated` 2026-09-18 → 2026-12-10 (schema `dateModified` follows it).
- Title, meta description and H1 **unchanged** (56 / 159 chars, both in range).

**Verified:** `npx tsc --noEmit` clean; `npm run validate:content` 0 errors (same 2 stale Sep/Oct
governance warnings); `npm run build` succeeds, 266/266 static pages (265 → 266); sitemap 187 → 188
URLs with no duplicate `<loc>`. `/status-check` **not touched** — still held to 15 December.

## 2026-12-10 — Merge 5 duplicate-intent pairs + new `/decline-reasons` hub (audit fix order 1 and 2)

The audit found 5–7 queries where two of our own indexable pages split relevance between them. Five
of those pairs are the same question answered twice, with the same triggers, the same three steps and
the same 90-day deadline — one page just had more headings. Those five are now one page each, and the
cluster has a head-term hub it never had.

### New URL

| URL | Before | After |
| --- | --- | --- |
| `/decline-reasons` | 404 — did not exist | **New.** Title `SASSA Decline Reasons: Every SRD Code \| SASSA Help Hub` (54) |
| `/decline-reasons` meta | — | `Every SASSA SRD decline reason explained: what each code means, what triggers it, how to fix the record, and how to appeal the declined month within 90 days.` (157) |
| `/decline-reasons` H1 | — | SASSA Decline Reasons: Every SRD Code Explained |
| `/decline-reasons` canonical | — | `https://www.sassahelphub.co.za/decline-reasons` |

2,300 words. Structure: what kind of decline it is (record mismatch / income check / rule or
application) → how to find your exact reason, including the zero-data channels → all 12 codes as
cards with meaning + fix → the four reasons behind most declines → how to appeal, including the two
90-day clocks → what an appeal cannot do → six habits that stop the decline repeating → 8 FAQs.
Schema: `Article` + `FAQPage` + `BreadcrumbList`. Internal links: 51, all resolving.

### Merged (301 to the survivor)

| Retired URL | Words | Destination | Words | Why the destination wins |
| --- | --- | --- | --- | --- |
| `/decline-reason/uif-registered` | 220 | `/status/uif-registered` | 206 | adds check methods (portal/USSD/WhatsApp/Moya/SMS), timeline and who to contact |
| `/decline-reason/nsfas-registered` | 173 | `/status/nsfas-registered` | 179 | same content plus the resolution path |
| `/decline-reason/identity-verification-failed` | 237 | `/status/identity-verification` | 212 | keeps the status cluster intact and matches the status wording users see |
| `/decline-reason/invalid-bank-details` | 219 | `/status/bank-details-pending` | 193 | the fix is identical; one page owns "bank details" |
| `/decline-reason/income-source-detected` | 220 | `/guides/income-source-detected-appeal` | 603 | the guide covers meaning, appeal route and the evidence rule at 2.7× the depth |

Before merging each pair I compared the actual body text, not just the titles. For the first four the
overlap was near-total (same four triggers, same three steps). The fifth had four competing pages —
the decline page, `/status/alternative-income-detected`, `/status/source-limit-exceeded` and the
603-word guide — so the guide became the single income-check answer and the decline page retired.

**No text was lost.** Every fact in a retired page (UIF record closed by the Labour Centre, NSFAS
0800 067 327, the PERSAL correction, the no-document-upload rule) exists on its destination or on the
new hub.

### Internal links repointed (not left as redirect hops)

25 references updated across `guides.json` (5), `status-meanings.json` (7), `updates.json` (11),
`common-problems` (4), `entities.ts` (4), plus `next.config.js` `/updates/update-2026-023`, which
pointed at a now-retired URL and would have become a 301 chain. Site-wide check of all 260 built HTML
files: **0 links to any merged URL.**

### Also fixed in the same pass (same cluster, accuracy only)

- **`government-payroll` appeal guidance contradicted the appeal rules.** Its "Appeal Guidance"
  field told users to "provide a formal letter from the government department confirming you are no
  longer employed" — on a page that also states, correctly, that the SRD appeal has no document
  upload. Rewritten to say the PERSAL record must be corrected at the department, and that a letter
  obtained afterwards cannot be added to the appeal. Same error existed on the two retired UIF/NSFAS
  records and died with them.
- **Two status pages were unreachable from the `/status` hub.** `self-exclusion` and
  `application-not-found` had no entry in the hub's summary map, so the hub silently filtered them
  out — they were linked only from the sitemap. Added, hub now lists all 22.
- `/status/declined` now links to the new hub; `/status` and `/common-problems` link to it too.

### Verification

- `npx tsc --noEmit` clean; `npm run validate:content` 0 errors (same 2 stale Sep/Oct governance
  warnings); `npm run build` succeeds.
- Sitemap 188 → **184** URLs (5 retired, 1 added), no duplicate `<loc>`, no retired URL remaining.
- All 5 redirects present in `.next/routes-manifest.json` at 301.
- Rendered title 54 chars and meta 157 chars, both in range and not truncated.
- `/status-check` **not touched** — still held to 15 December.

## 2026-12-10 — Fix 8 truncated SERP titles (titles cut mid-phrase by the brand suffix)

`clampTitle` reserves 17 characters for ` | SASSA Help Hub`, leaving 43 for the title itself. Any
authored title longer than that gets cut at a word boundary — which is fine when the cut lands after
a complete phrase, and broken when it does not. Eight pages were rendering a title that stops
mid-phrase, including a dangling opening quote:

| URL | Before (rendered) | After |
| --- | --- | --- |
| `/status/alternative-income-detected` | SASSA Status: 'Alternative Income | SASSA Status: 'Alternative Income Detected' |
| `/status/self-exclusion` | SASSA Status: 'Self-Exclusion Response | SASSA Status: 'Self-Exclusion Response' |
| `/decline-reason/deceased-dha-record` | SASSA Decline Reason: 'Deceased Record | SASSA Declined: 'Deceased Record on DHA' |
| `/decline-reason/duplicate-application` | SASSA Decline Reason: 'Duplicate | SASSA Declined: 'Duplicate Application' |
| `/decline-reason/existing-sassa-grant` | SASSA Decline Reason: 'Existing SASSA | SASSA Declined: 'Existing SASSA Grant' |
| `/decline-reason/government-payroll` | SASSA Decline Reason: 'Government Payroll | SASSA Declined: 'Government Payroll' |
| `/decline-reason/self-correction-required` | SASSA Decline Reason: 'Self-Correction | SASSA Declined: 'Self-Correction Required' |
| `/guides/sassa-grant-renewal` | Why Your SASSA Grant Is Checked Every | Why SASSA Rechecks Your Grant Every Month |

**How:** added an optional short-title field rather than rewriting the long ones — `seo_title` in
`status-meanings.json` and `decline-reasons.json`, `seoTitle` in `guides.json` — and each template now
prefers it (`clampTitle(x.seo_title || x.title)`). The long `title` still drives the H1 and the
`Article` headline, so the on-page heading keeps the full phrasing:

| URL | H1 (unchanged) |
| --- | --- |
| `/guides/sassa-grant-renewal` | Why Your SASSA Grant Is Checked Every Month (Reassessment Guide 2026) |
| `/decline-reason/duplicate-application` | SASSA Decline Reason: 'Duplicate Application' — What It Means & How to Fix |

The two `/decline-reason` pages that already fitted (`age-outside-range`, `income-not-proven`) were
re-titled to `SASSA Declined: '…'` as well, so the seven-page family reads consistently in the SERP.
All eight titles are now 35–43 characters plus the suffix, and every one is balanced (no dangling
quote).

**Meta description fixed on one page.** `/guides/biometric-fix-guide` ended mid-phrase at 155
characters — `…and clear your 'Self-Correction`. Rewritten to 142 characters and complete. Site-wide
check: all **259** rendered descriptions are unique and none is cut mid-phrase.

**Not changed:** `/updates/update-2026-011` still has a cut title in its generated HTML, but the URL
is a 301 to `/guides/bank-details-pending-fix` (Phase 5), so the title never reaches a search result.

**Verified:** `npx tsc --noEmit` clean; `npm run validate:content` 0 errors; `npm run build` succeeds;
re-ran the title audit across all 260 built pages — no unbalanced-quote or stop-word endings remain
except the `Terms of Service` possessive and the redirected update above. `/status-check` untouched.

## 2026-12-10 — Serp-title pass: 38 titles that were cut mid-phrase across guides, grants and banking

The earlier fix caught titles that ended on a dangling quote or stop-word. It missed the larger
problem: `clampTitle` cuts at a word boundary, so a long title usually loses its **object**, not a
preposition — and that reads as broken while looking superficially fine.

Examples of what was live before this change:

| URL | Rendered before | Rendered after |
| --- | --- | --- |
| `/guides/what-does-funeral-cover-cost` | How Much Does Funeral Cover Cost in South | How Much Does Funeral Cover Cost in SA |
| `/guides/guide-reinstate-grant` | How to Reinstate a Lapsed or Suspended | How to Reinstate a Lapsed SASSA Grant |
| `/guides/sassa-update-information` | What to Do If SASSA Asks You to Update | SASSA Asks You to Update Your Details |
| `/guides/grant-amounts-history` | SASSA Grant Amounts 2020–2026: Complete | SASSA Grant Amounts 2020-2026 |
| `/guides/official-sassa-portal-guide` | The Official SASSA Websites: SRD Portal | The Official SASSA Websites and Portals |
| `/guides/micro-business-srd` | How to Work While Receiving the R370 SRD | Working While on the R370 SRD Grant |
| `/guides/bulk-means-test` | SASSA Bulk Means Test: Why SASSA Checks | SASSA Bulk Means Test Explained |
| `/guides/document-checklist` | SASSA Documents Checklist 2026: Every Grant | SASSA Documents Checklist 2026 |
| `/grants/care-dependency-grant` | SASSA Care Dependency Grant 2026: Complete | SASSA Care Dependency Grant 2026 |
| `/grants/war-veterans-grant` | SASSA War Veterans Grant 2026: Complete | SASSA War Veterans Grant 2026 |
| `/grants/disability-grant` | SASSA Disability Grant 2026: Eligibility | SASSA Disability Grant 2026: Who Qualifies |
| `/banking/tymebank` | SASSA Grant Into TymeBank — Guide | SASSA Grant Into TymeBank — How It Works |
| `/banking/bank-transfer` | SASSA Grant Bank Transfer — How to Receive | SASSA Grant Bank Transfer — How It Works |
| `/banking/capitec` | SASSA Grant Into Capitec — How to Receive | SASSA Grant Into Capitec — How It Works |
| `/banking/cash-send-boxer` | SASSA Cash Send at Boxer — How to Collect | *(already complete at 41)* |

**Scale:** 28 of 43 guides were over the 43-character budget and every one of those rendered a cut
title. 5 grant pages and 4 banking pages had the same defect. All 38 now fit, and none is cut.

**Method:** the short-title field added in the previous pass (`seoTitle` in `guides.json`,
`seo_title` in the grant and banking JSON) is now honoured by two more templates —
`/grants/[slug]` and `/banking/[slug]` — so the long authored title still renders as the H1 while the
SERP title stays complete. Example: `/banking/tymebank` keeps the H1 "SASSA Grant Into TymeBank — Guide
to Receiving & Checking Your Status" and shows "SASSA Grant Into TymeBank — How It Works" in the SERP.

**Not touched:** `/status-check` (held to 15 December) still renders 55 characters and will be handled
in the 15 December pass. `/updates/update-2026-011` still renders a cut title but is a 301 to
`/guides/bank-details-pending-fix`, so it never reaches a search result.

**Verified:** `npx tsc --noEmit` clean; `npm run validate:content` 0 errors; `npm run build` succeeds;
programmatic audit of all 260 built pages finds no rendered title above 43 characters plus suffix and
no title cut mid-phrase in guides (0 remaining), grants or banking.

## 2026-12-10 — New guide: `/guides/sassa-srd-r624-income-threshold` (competitor gap #3)

Both competitors target the R624 query and we had no explainer — only a calculator. This is the page
that owns the term.

| | |
| --- | --- |
| URL | `/guides/sassa-srd-r624-income-threshold` |
| SERP title | `SASSA R624 Income Limit: SRD Means Test \| SASSA Help Hub` (56 total, 39 before suffix) |
| H1 | SASSA R624 Income Limit: How the SRD Means Test Works |
| Meta | `The R624 income limit decides whether your SRD grant is approved each month. What counts as a deposit, what does not, and what to do if you are declined.` (153) |
| Canonical | `https://www.sassahelphub.co.za/guides/sassa-srd-r624-income-threshold` |
| Length | 2,301 words, 15 sections, 10 FAQs |
| Schema | `HowTo` + `FAQPage` + `BreadcrumbList` + `Article` |

Sections: R624 vs R370 → why the limit is R624 → deposits not salary → what counts → what does not →
gifts/stokvels/money you hold for others → the exact-R624 boundary → three months, three outcomes
(worked arithmetic) → which accounts the check can see → why a month passes then fails → the status
wording you will actually see → identity misuse as fraud → the 90-day appeal and its no-new-evidence
limit → habits that work → R624 is not the permanent-grant threshold.

**Deliberate omissions.** No invented list of excluded deposit types — SASSA has not published one, so
the page says so and routes the reader to the appeal. No case law or litigation claims. The R9,350
permanent-grant figure is reused from `/guides/bulk-means-test`, where it is already published.

**Duplicate control.** Three existing pages touch this topic, so the split is explicit: this page owns
the *definition and mechanics* of the threshold; `/guides/micro-business-srd` keeps the "can I work"
angle; `/guides/bulk-means-test` keeps the enforcement/flagging angle. `/guides/bulk-means-test`
now links here and no longer links to itself — its `relatedLinks` contained its own URL, so one of its
four related links was a no-op.

**Inbound links added:** `/guides/bulk-means-test`, `/guides/micro-business-srd`,
`/guides/income-source-detected-appeal`, `/guides/srd-r350-vs-r370`, plus the three status pages in the
income-check family — `/status/alternative-income-detected`, `/status/source-limit-exceeded`,
`/status/means-test-failed`.

**Verified:** `npx tsc --noEmit` clean; `npm run validate:content` 0 errors; `npm run build` succeeds;
sitemap 184 → 185 with the new URL; all 42 internal links on the page resolve (only `/logo.png` and
`/search`, which are site chrome, are not sitemap URLs); 46 pages link to it. `/status-check` untouched.

## 2026-12-10 — New page: `/status-check-permanent-grants` (competitor gap #4)

The competitor set owns an entire keyword family we had no page for: "sassa status check old age",
"disability grant status", "child support grant status". Our `/status-check` is SRD-only, and so is
every status page in the `/status` cluster.

| | |
| --- | --- |
| URL | `/status-check-permanent-grants` |
| SERP title | `SASSA Permanent Grant Status Check \| SASSA Help Hub` (51 total, 34 before suffix) |
| H1 | SASSA Permanent Grant Status Check: Old Age, Disability & Child |
| Meta | 143 chars |
| Length | 2,560 words, 10 FAQs |
| Schema | `Article` + `FAQPage` + `BreadcrumbList` |

### The honest answer, and why it is the whole point

The page leads with the thing every competing "status check" page buries: **there is no
srd.sassa.gov.za-style checker for permanent grants.** Entering an ID on the SRD portal for an Older
Persons, Disability or Child Support grant returns nothing, and "no record found" there does not mean
the grant does not exist. So instead of inventing a checker, the page documents the four channels that
do answer, and says plainly what each cannot do.

**Channel facts were verified against SASSA's own site on 10 December, not assumed:**

- `services.sassa.gov.za` → the SASSA Services Portal, a separate system from the SRD portal,
  requiring its own registered account. The portal itself states that updating the method of payment
  is currently unavailable online.
- `0800 60 10 11` → confirmed as the contact number on sassa.gov.za.
- `082 601 0111` → the WhatsApp line, which our own `/guides/sassa-whatsapp` documents as covering
  review status and proof-of-life, **not** permanent-grant application outcomes. The page says so.
- Local offices → the only channel that can correct a record on the spot.

Sections: why the SRD portal cannot help → which seven grants are permanent (with 2026 amounts from
`canonical-facts.json`) → the four channels → what each of the six statuses means → the "approved but
unpaid" problem → life certificates and suspensions → the five-step order to check if money is
missing → appealing a declined permanent grant → 10 FAQs.

### Deliberate restraint

- **No invented application timeline.** SASSA does not publish a single processing time for permanent
  grant applications, so the page says the honest thing: there is no online countdown, so follow up.
- **No invented appeal URL.** The 90-day window and the Independent Tribunal are stated, but the page
  does not pretend the SRD appeals portal handles permanent grants — it says the route differs and to
  confirm it with the office or helpline.
- **Gold Card / Postbank Black Card** is given its own section because it is the most common cause of
  "approved but unpaid" right now, using the facts already published in `canonical-facts.json` (Gold
  Card stopped working 31 August 2026, replacement free, balance carries over, `*120*355#` locator).

### Internal links

Added to the sitemap at priority 0.8. Linked from `/status` (CTA area, next to the decline-reasons
link), `/payment-calendar` (status pills), and the `related` array of all seven permanent-grant pages —
so the grant pages that already rank for "old age grant" and "disability grant" pass relevance into it.
9 pages link in. `/status-check` was **not** touched: it is still held to 15 December, so the link from
there will be added in that pass.

**Verified:** `npx tsc --noEmit` clean; `npm run validate:content` 0 errors; `npm run build` succeeds;
sitemap 185 → 186; all 48 internal links resolve; title 34 + suffix and meta 143, both complete (the
first draft of the meta cut at 158 on "what to do" and was rewritten before commit).

## 2026-12-10 — Competitor gap #5 closed by strengthening `/status/approved`, not by adding a page

The plan called for a new page answering "approved but no payment date" and "how long after approval
until paid". Reading the existing page first showed it already owned both: the title is literally
"SASSA Approved but No Pay Day", and its 7 FAQs included "How long after 'Approved' until I get a Pay
Day?". A new URL would have recreated the exact cannibalisation that the merge pass in this same
release was meant to remove.

**Changed instead, on `/status/approved`:**

- **New step: "The week after approval, in order."** Turns the answer into a sequence — approval →
  Pay Day assignment (day 0–7) → batch runs → money reflects (1–3 business days) → what to do at
  3 business days past Pay Day. The page previously described these as prose in two separate fields;
  the sequence is what people are actually looking for.
- **Two FAQs added, worded as the query:** "Approved but no payment date after a week — should I
  worry?" and "How long after approval until the money is actually paid?" The second gives the
  realistic 2–10 day window from approval to money in hand, which the page implied but never stated.
- Added `/status-check-permanent-grants` to its related links, so someone on a permanent grant who
  lands here is routed to the right page.

**No facts added.** Every figure (1–7 days to a Pay Day, 1–3 business days to reflect, the 15th
assessment point) was already published on this page. `/status/approved` now renders 1,890 words
including chrome, up from roughly 1,450, with 9 FAQ schema questions.

**Gap map updated** with a progress log so the remaining items (#6, #8, #9) are visible and #5 is
recorded as deliberately not built.

**Verified:** `npx tsc --noEmit` clean; `npm run validate:content` 0 errors; `npm run build` succeeds;
timeline and both new FAQs present in the rendered HTML; `/status-check` still untouched.

## 2026-12-10 — New guide: `/guides/which-number-is-linked-sassa` (gap #6) + two fabricated facts removed

### The new page

| | |
| --- | --- |
| URL | `/guides/which-number-is-linked-sassa` |
| SERP title | `Which Number Is Linked to My SASSA Grant \| SASSA Help Hub` (57 total, 40 before suffix) |
| H1 | Which Phone Number Is Linked to Your SASSA Grant? |
| Meta | 152 chars |
| Length | 1,502 words, 9 sections, 8 FAQs |

The query is a utility question with no good answer anywhere: "which number is linked to my grant".
SASSA does not publish one, and the reason is sound — a lookup that revealed a registered number to
anyone holding an ID number would tell scammers exactly which number to target. So the page explains
that plainly, then gives the method that actually works:

- **Test candidates on srd.sassa.gov.za.** The ID + number pair that gets you a PIN prompt is the one
  on the record. A failure is the answer, nothing changes on your record, and you are not locked out.
- **Work backwards through your own evidence** — SMS history from SASSA, the handset used on the day,
  whoever helped you apply, an old SIM in another phone.
- **When the number is dead**, it cannot be fixed online, because the change itself is confirmed by a
  PIN to the number you no longer have. That is the office route.

It also separates the three numbers people confuse (SASSA record / bank notification number / Home
Affairs record), covers what SASSA actually sends to that number, and closes with the rule that
matters: nothing SASSA sends asks for your PIN, a card number or a fee.

### Two fabricated facts removed from existing pages

Writing this page exposed claims already live elsewhere in the number cluster that were never
sourced. Both are gone:

| Page | Was published | Now |
| --- | --- | --- |
| `/guides/lost-phone-number` | "Use the 2026 SASSA Self-Service Portal at www.sassa.gov.za and update your profile under 'Contact Details'" | Points at the real portal, `services.sassa.gov.za`, and states the limit: the change is confirmed by a PIN to the old number, so it cannot work if that number is dead |
| `/guides/lost-phone-number` | "SASSA typically processes phone number changes within 3 to 7 working days" | SASSA publishes no standard turnaround; follow up after 10 working days |
| `/guides/sassa-update-information` | "Phone number changes, banking details, and address updates may be done through the SASSA Self-Service Portal at www.sassa.gov.za" | Same correction — `services.sassa.gov.za`, and only where the change can be PIN-verified |
| `/guides/sassa-update-information` | "Simple updates take 1 to 2 working days. Phone number changes take 3 to 7 working days. Document verification updates are usually processed immediately" | Turnarounds removed. Document verification happens during the visit; nothing else has a published standard |
| `/guides/sassa-update-information` (step) | Same per-type day counts repeated in the office-visit step | Rewritten to match |

There is no "Self-Service Portal" link on www.sassa.gov.za. The site's real online-services entry point
is `services.sassa.gov.za`, which the homepage links to as "Social Grant Applications". The invented
turnaround figures had no source at all. Both would have been caught by an editor who checked, which
is the standard this cluster should have been held to when it was written.

Also softened the Moya step on `/guides/lost-phone-number`: it previously implied you can "sometimes"
change your number through the app. It now says the contact-detail option varies by app version, and
that Moya cannot help when the number is dead because any change still has to verify you.

**Guardrail check:** the new page deliberately does not mention SMS `32555` or `*134*7737#`. Both are
already flagged in `canonical-facts.json` as widely shared but unconfirmed on sassa.gov.za, and the
repo rule is that they are never presented as official methods. Verified absent from the rendered HTML.

**Verified:** `npx tsc --noEmit` clean; `npm run validate:content` 0 errors; `npm run build` succeeds;
sitemap 186 → 187; all 37 internal links on the new page resolve; 7 pages link in (lost-phone-number,
ussd-codes, sassa-whatsapp, bank-details-pending-fix, the R624 guide, `/status/bank-details-pending`,
`/status/identity-verification`); grep confirms the removed wording is gone from the built HTML.
`/status-check` untouched.

## 2026-12-10 — Two calculators: payment-date estimator + SRD back-pay (gap #8)

Both competitors run a payment-date estimator and a back-pay calculator; we ran neither, and both
answer questions people type when money is late. Built as tools, not articles, because the answer
depends on inputs.

| | Payment date estimator | SRD back-pay calculator |
| --- | --- | --- |
| URL | `/tools/payment-date-estimator` | `/tools/srd-back-pay-calculator` |
| Title | `SASSA Payment Date Estimator (2026)` (34 + suffix) | `SRD Back-Pay Calculator (2026)` (29 + suffix) |
| Meta | 156 chars | 130 chars |
| Inputs | grant + month | first month approved + first month paid |
| Schema | `BreadcrumbList` + `FAQPage` | `BreadcrumbList` + `FAQPage` |

### The estimator's honesty rule

It reads `payment-schedule-forecast.json` — the same file `/payment-calendar` uses — and shows a
**Confirmed** date where SASSA has published one. Only when there is no record at all does it fall
back to the normal pattern (Older Persons 2nd, Disability 3rd, Children's 4th, moved forward off a
weekend). That fallback is labelled *Estimated*, and the page says plainly that it does not apply
SASSA's public-holiday moves.

**The SRD branch never estimates.** SRD R370 has no fixed day, so the tool returns "Not announced
yet — SASSA announces it in the second half of the month, usually around the 20th". A guessed SRD
date is the one error that makes a person miss a payment, so the tool refuses to produce one.

It also prints the whole month's schedule beside the answer, so the result is checkable rather than a
single number.

### The back-pay rule

Counts **approved** months only, at the SRD amount from `canonical-facts.json` (no rand value is
hardcoded — change the fact and the tool changes). Three caveats are always shown:

- a declined month you did not appeal is not owed — it is a closed decision;
- an approved appeal sets aside the decision but does not by itself set a payment date;
- SASSA pays back-pay in a batch and may split it.

This matches what is already published elsewhere on the site (`/guides/srd-reapplication`: "An
approved appeal sets aside the declined decision, but payment timing is a separate step and is not
guaranteed"). The tool page repeats the distinction in prose rather than hiding it behind the number.

### Wiring

Both registered in `src/lib/tools/registry.ts` (payments cluster), which automatically adds them to
the `/tools` hub, the navbar dropdown, the sitemap and site search. Inbound links added from
`/payment-calendar` (estimator pill), `/tools/payment-troubleshooter`, `/status/approved`,
`/status/paid`, `/grants/srd-r370-grant`, `/guides/fourth-payment-day-guide` and
`/guides/missing-grant-payment-guide` — 8 and 5 inbound respectively.

`src/lib/tools/paymentDates.ts` holds the date maths with no hardcoded years: `parseMonthValue`,
`monthKey`, `projectDate`, `prettyDate`, `monthsBetween`. Projection tested directly — 2 Dec 2026 →
Wednesday 2 December; 4 Apr 2027 → Monday 5 April; 2 May 2027 → Monday 3 May.

**Verified:** `npx tsc --noEmit` clean; `npm run validate:content` 0 errors; `npm run build` succeeds;
sitemap 187 → 189; both pages listed; all 33 links on each resolve; no `{{token}}` leaked into either
page; SSR of the estimator defaults to the current month and renders the confirmed
"Wednesday 2 December 2026"; back-pay SSR defaults to Oct→Dec and renders R740 (2 × R370).
`/status-check` still untouched.

## 2026-12-10 — Three guides close gap #9: food parcels, multiple grants, death of a beneficiary

The last build-order item was three unrelated queries bundled together. Written as three guides because
they answer three different things, but all three are built on eligibility text pulled from SASSA's own
grant pages on 10 December — not on what other sites say.

| URL | Words | FAQs | SERP title |
| --- | --- | --- | --- |
| `/guides/sassa-food-parcels` | 1,489 authored | 8 | `SASSA Food Parcels and Social Relief` (36 + suffix) |
| `/guides/multiple-sassa-grants` | 1,587 authored | 8 | `Can You Get Two SASSA Grants at Once?` (37 + suffix) |
| `/guides/sassa-grant-after-death` | 1,390 authored | 8 | `SASSA Grant After a Death: What to Do` (37 + suffix) |

### What SASSA's own pages actually say

Six facts did most of the work, and all six are direct from `sassa.gov.za` or the Services Portal FAQ:

- **One main grant per person.** Older Persons: "must not be in receipt of another social grant for him or
  herself." Disability: "must not be in receipt of another social grant in respect of him or herself."
  War Veterans: "cannot be a recipient of other adult grants."
- **Grant-in-Aid is a supplement, not a competitor** — paid to someone already receiving Older Persons,
  Disability or War Veterans who needs regular help with personal care.
- **The Disability Grant converts to Older Persons automatically in the month the beneficiary turns 60.**
  This was the single most useful discovery: it replaces a page of speculation about "losing" a grant.
- **Child grants are paid in respect of the child**, which is why a pensioner can hold a Care Dependency
  Grant and Child Support Grants alongside their own grant.
- **The six Social Relief of Distress criteria**, verbatim, including "awaiting payment of an approved
  social grant" and the disaster route.
- **SRD is "short-term (maximum 3 months)" and the amount "is determined by SASSA and may vary"** — which
  is why the food-parcels page refuses to quote a parcel value.

### The conflict we did not paper over

SASSA's Social Relief of Distress page says an application after a **breadwinner's death** must be made
**within three months**. The Services Portal FAQ says **within twelve months**. Both are on SASSA's own
site. Rather than pick the tidier one, both pages state the conflict and tell the reader to treat three
months as the deadline and raise the twelve-month wording at the office. That is the honest answer, and
it is more useful than a confident wrong date.

### Facts we refused to publish

- **No parcel contents or rand value.** SASSA does not publish a national parcel specification; quoting
  one would be inventing specificity.
- **No repayment timeline or refund process for post-death payments.** The pages state that a grant is
  personal and not inherited, that payments after a death can be recovered, and that the family should
  not draw them — but not a procedure or a number of days, because we could not source one.
- **No "months paid after death" rule.** Competitor pages publish one; we could not verify it, so the
  page says it depends on the office.
- **No outdated amounts.** The Services Portal FAQ still quotes R1 890 / R1 910 for the Older Persons
  Grant. Our canonical facts (R2 400 / R2 420) were used instead, and the stale figures are nowhere on
  the page.

### Internal links

9 pages link to `multiple-sassa-grants` (six grant pages plus the comparison guide), 5 to
`sassa-grant-after-death`, 4 to `sassa-food-parcels`. All three cross-link each other, so the cluster is
navigable without going through `/guides`.

**Verified:** `npx tsc --noEmit` clean; `npm run validate:content` 0 errors; `npm run build` succeeds;
sitemap 189 → 192; all three listed; 34–38 internal links per page, none unresolved; `HowTo` +
`FAQPage` + `BreadcrumbList` render on each; titles 53–54 total with the phrase intact before the
suffix; metas 143–148. `/status-check` still untouched.

## 2026-12-11 — Status-page fact fixes, deeper status/decline pages, guide consolidation, 6 noindexes, metadata width

- **Commits:** `389646b` (status shortcode), `ff8b12e` (status meanings), `3c2b76f` (decline
  reasons), `4e482dc` (guide strengthening), `e55a568` (noindex), `34fcb66` (link repointing),
  plus the metadata-width change in `src/lib/seo.ts`.
- **Why:** after the 10 December competitor work, three risks were left: pages that could
  answer the query but were too thin to rank, an unverified phone number rendered as fact on
  22 pages, and six legacy guides pulling the site off-topic. All three are fixable without
  adding a single new URL, which is the right move while the site is still recovering.

### 1. Unverified SMS shortcode removed from 22 status pages

The check-methods panel on every `/status/*` page listed `SMS 32147` as a way to get a status
update. No SASSA page publishes that number, and the more widely circulated `32555` is not
published either. Replaced with the toll-free helpline, which is in `canonical-facts.json`.
Zero of the 22 rendered pages now contain `32147`.

### 2. Thirteen thin status pages deepened (no metadata change)

`pending`, `declined`, `under-review`, `appeal-pending`, `alternative-income-detected`,
`application-invalid`, `suspended`, `no-status`, `application-not-found`, `paid`,
`source-limit-exceeded`, `application-complete`, `cancelled`, `reapplication-required`,
`nsfas-registered`, `referred`, `self-exclusion`, `uif-registered`, `means-test-failed`,
`bank-details-pending`, `identity-verification` were the target set; the 13 shortest received
4-6 status-specific FAQs, a "what not to do" list and richer fix steps. Medians: 303 → 537
words. `faqs` did not exist on these records before, so `FAQPage` schema is new on all of them.

Field-level diff confirms only `faqs`, `what_not_to_do`, `how_to_fix`, `why_it_happens`,
`related` and `last_updated` changed. Titles, descriptions and H1s are byte-identical.

Three fabrications also removed in the same pass:

- `cancelled` and `reapplication-required` told readers to "reapply via WhatsApp or the Moya
  app". Neither channel can submit an SRD application; the step now points at
  `srd.sassa.gov.za` with the same ID and cellphone number.
- `application-invalid` required a "RICA'd number". RICA is a SIM-registration rule, not a
  published SASSA requirement for an SRD application. Rewritten as a number that can receive
  the OTP.
- `nsfas-registered` and `uif-registered` listed themselves in `related`.

### 3. Seven decline-reason pages deepened

`existing-sassa-grant`, `government-payroll`, `age-outside-range`, `deceased-dha-record`,
`self-correction-required`, `duplicate-application` and `income-not-proven` were 223-266 words
with no FAQs. Each now carries five reason-specific FAQs (401-509 words) and renders
`FAQPage` schema alongside the existing `HowTo`. No advice was added that the appeal process
cannot do - every entry states that the SRD appeal is a reason selection with no document
upload, because that is the mistake these pages exist to prevent.

The "all decline reasons" link on each spoke pointed at `/status/declined`; it now points at
`/decline-reasons`, the hub created in the 10 December merge pass.

### 4. Three gap-map queries answered on existing guides, no new URLs

| URL | Change | Before → after title |
| --- | --- | --- |
| `/guides/ussd-codes` | new decision table (data vs airtime vs phone needed, per method), Postbank balance section corrected to the account number, 4 new FAQs | `SASSA USSD Codes: Check Your Grant Status` → `SASSA USSD Codes: Check Status Without Data` |
| `/guides/srd-reapplication` | repurposed as the reapply-vs-appeal decision page: status-to-route table first, 4 new FAQs separating the tracks | `SRD Reapplication: When You Must Reapply` → `Reapply or Appeal? SASSA SRD Decision Guide` |
| `/guides/sassa-payment-methods` | new SRD vs permanent-grant split (cash send is SRD only, permanent grants are account or Postbank card, pay dates differ), new permanent-grant payment section | `SASSA Payment Methods 2026: Fastest Options` → `SASSA Payment Methods: SRD vs Permanent` |

Each page already owned its query; the new pages in the build order would have cannibalised
them. All three titles render at 60 characters including the suffix, none truncated.

### 4b. `/guides/lost-phone-number` — the "no OTP, no application ID" case

The competitor splits this into two pages (`change-sassa-phone-number-without-otp`,
`change-srd-number-without-application-id`). The existing guide already sent a blocked
reader to the office, but never said that an application reference is not needed, and never
answered the SIM-ownership case. The office step now states the record is found from the
13-digit ID number, and four FAQs were added: change without the OTP, change without the
application ID, a SIM registered in someone else's name, and whether a number change affects
the grant. Title and description unchanged; 6 FAQs total.

### 5. Six off-topic guides noindexed (sitemap 192 → 186)

`what-does-funeral-cover-cost`, `funeral-cover-south-africa-comparison`,
`free-skills-courses-south-africa`, `ways-to-make-extra-income-south-africa`,
`compare-financial-options-south-africa` and `affordable-data-bundles-south-africa` are
205-306 words, outside the site's SASSA scope, and cannot monetise because no affiliate env
vars are set. They now return `noindex, follow`: the URLs stay live for anyone with a
bookmark, but they are out of the sitemap, the search index and the `/guides` hub, and the
now-empty "Money, Insurance & Jobs" category is gone.

Internal links that pointed at them were repointed rather than left dangling: the SRD, Old
Age and Child Support grant `nextSteps`, the `nextSteps` on the `sim-replacement-south-africa`,
`lost-phone-number` and `micro-business-srd` guides, the entity related-link graph, and the
common-problems finance section. A render-level audit over all 268 HTML pages confirms no
indexable page links to a noindexed one.

### 6. Metadata width pass (32 descriptions)

`clampDescription` cut at the last full stop inside 160 characters even when that full stop
was at 71, so pages shipped half-width snippets. The clamp now prefers a sentence end at 110+
characters, then a clause break in the last 45 characters, then a whole word, and skips commas
between digits and the colon in `https://`. 32 descriptions widened to a median of 138
characters; none over 160, none ending on a stopword or punctuation. Full before/after table:
`docs/seo/2026-12-11-metadata-width-pass.md`.

### Checks

- `npx tsc --noEmit` clean; `npm run lint` 0 errors (83 pre-existing warnings); `npm test` 4/4;
  `npm run validate:content` 0 errors (2 stale September/October governance warnings).
- Build: 270 routes, 268 HTML pages. **0 titles over 60 characters** across all of them.
- Sitemap 192 → 186 URLs; no noindexed guide appears in it.
- Facts: only `canonical-facts.json` values used (`*120*69277#`, 0800 60 10 11, 082 601 0111,
  `*120*355#`, R370/R580/R2 400/R2 420, R624). No parcel value, no post-death repayment
  timeline, no stale Services Portal amounts.
- `/status-check` **not touched**: last change 8 December, next pass 15 December.


## 2026-12-12 — Recovery assessment: deprecated schema removed, byline/date on the money page, deployment identity fixed

Owner supplied the GSC 28-day export (13 Nov – 10 Dec 2026) and confirmed the author
(Lucky Cungwa) and hCode as the production host. Assessment:
`docs/seo/2026-12-12-recovery-assessment.md`. No title, canonical, robots, URL or
redirect changes on any money page — all four were verified byte-identical after the
build.

### 1. `/status-check` — deprecated `HowTo` JSON-LD removed

Google retired HowTo rich results in September 2023, so the markup could not produce a
SERP feature and only added unverified structure to the highest-value page. The same
three steps stay visible in the body. `FAQPage` and `BreadcrumbList` untouched. Two dead
locals (`FaExternalLinkAlt`, `prevMonthLabel`) removed in the same pass; the file now
lints clean.

### 2. `/status-check` — author byline and verification date added

The money page carried no author attribution and no visible "last checked" date, while
`/payment-calendar`, `/decline-reasons`, `/glossary`, `/sassa-offices` and
`/status-check-permanent-grants` all had one. It now renders
`Written by Lucky Cungwa | Updated: 9 December 2026`, sourced from
`AUTHOR_CONFIG.name` and `schedule.governance.lastVerified` — the same governance date
the payment calendar shows, so the two cannot disagree. Renders only when the current
month has a governance block, so it can never print a guessed date.

### 3. Dates render as prose, not database strings

`src/lib/date-format.ts` (`formatLongDate`) converts `2026-12-09` → `9 December 2026`
for `EditorialMeta` and `EditorialFooter`. ISO dates are parsed manually rather than via
`new Date("2026-12-09")`, which treats a bare date as UTC midnight and can render the
previous day. Non-ISO governance placeholders (`TBC`, `TBA`) pass through unchanged.

### 4. Deployment identity — `/api/deployment-status` no longer returns 503

hCode does not export a commit variable, so the endpoint answered `503` and production
could not be identified, which makes any ranking change unattributable. `next.config.js`
now falls back to `git rev-parse --short HEAD` from the build checkout. Verified against
a local production server: `200 {"commit":"3308214"}`.

### 5. `docs/DEPLOYMENT_NETLIFY.md` marked superseded

It still claimed Netlify was the only supported deployment target, contradicting the
live hCode setup and `docs/DEPLOYMENT_HCODE.md`. It is now headed "HISTORICAL,
SUPERSEDED" with a pointer to `DEPLOYMENT_HCODE.md`; the incident history is kept.

### Not changed, deliberately

- `/payment-calendar` title — fixed 8 December, converting at 0.57% against 51% of all
  impressions. Changing it again would destroy the attribution for that fix.
- `/status-check` title/H1/description — converts at 8.47% at position 17.43. Frozen
  until 15 December per `2026-12-09-decline-diagnosis.md`.
- `/dates/*` titles — already differentiated from `/payment-calendar`; making them
  compete for the head date phrase would split a signal the calendar wins at 8.86.
- `AUTHOR_CONFIG.sameAs` — still `[]`. The owner confirmed the author's name but not any
  profile URLs, and an invented or unverifiable `sameAs` is worse than none.

### Checks

- `npx tsc --noEmit` clean; `eslint .` 0 errors (81 pre-existing warnings);
  `npm run validate:content` 0 errors (2 stale September/October governance warnings);
  `npm run build` succeeds.
- Rendered `/status-check` title, canonical and `robots` unchanged from the pre-change
  build; byline renders `Written by Lucky Cungwa | Updated: 9 December 2026`.
- `/payment-calendar` now renders `Updated: 9 December 2026` instead of `2026-12-09`.


## 2026-12-27 — Phase C consolidation, schema cleanup, 2027 date readiness

Full report: `docs/seo/2026-12-27-phase-c-consolidation.md`. No title, canonical, robots or
redirect changes on money pages.

### 1. Removed remaining deprecated `HowTo` schema; added Article to guides (commit `4567e2c`)

- Dropped `howToSchema()` calls/imports from `/appeals/[step]`, `/banking/[slug]`,
  `/decline-reason/[slug]` and `/guides/[id]`; removed the unused builder from
  `src/lib/schema.ts`. Article/Breadcrumb/FAQ schema on those templates is unchanged.
- Added `articleSchema()` to `/guides/[id]` using each guide's title, description, author
  and `lastUpdated`, matching the other content templates.

### 2. Sitemap consolidation + 2027 date readiness (commit `5bd9074`)

- `/sitemap.xml` now excludes fully past `/dates/[month]` months (September, October and
  November 2026 as of 27 Dec) while keeping all seven routes reachable and indexable; added
  `revalidate = 900` so the list rolls forward without a redeploy (e.g. December 2026 drops
  on 1 Jan 2027). Local build: sitemap 190 → 187 URLs.
- `/payment-calendar` Event structured data now includes only current/upcoming months; the
  visible comparison grid still shows every month.
- Fixed `isMonthPast()` off-by-one (1-based month vs 0-based `getMonth()`) and
  `getDisplayedMonth()` fallback so a missing current month selects the nearest future
  month instead of always September 2026.
- `/status-check` December 2026 notice is now generated from the current month's forecast
  entry (confirmed window / not-yet-announced / generic), so the heading and body stay
  consistent from January 2027.
- `public/llms.txt` aligned with `canonical-facts.json`: WhatsApp `082 601 0111`
  (self-service) plus older SRD line `082 046 8553`; removed unverified legacy USSD code.

### Checks

- `npx tsc --noEmit` clean; `npm run lint` 0 errors (82 warnings); `npm test` 4/4;
  `npm run validate:content` 0 errors, 5 stale-governance warnings; `npm run build`
  succeeds (274 static pages).
- Local production route checks: `/sitemap.xml` 187 URLs, no duplicates, no past dates;
  all seven `/dates/*` routes 200 with self-canonical; `/status-check` no HowTo, notice
  renders the confirmed 21–23 Dec window; `/payment-calendar` 17 Events, no September event;
  changed guide/appeal/banking/decline templates carry Article/Breadcrumb/FAQ and no HowTo;
  83 internal links checked (82 × 200, one intentional 301 from the November page).
- **Deployment:** commits pushed to `origin/main` (`5bd9074`), but live production still
  serves the pre-change sitemap (190 URLs) and hardcoded December notice, and
  `/api/deployment-status` still returns 503. Deployment not verified — owner/host action needed.
- GSC baseline unchanged from the 12 December assessment; no fresh export this session.
