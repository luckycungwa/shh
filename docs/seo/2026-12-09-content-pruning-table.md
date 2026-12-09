# Content pruning review — /updates inventory (Phase 5)

**Prepared:** 9 December 2026
**Status:** SHIPPED — owner approved on 9 December 2026. Applied in commit `phase 5+6` follow-up.
**Scope:** the 37 entries in `public/data/updates.json`.

## Why this exists

The 26 November decline was site-wide, not page-specific, but a large news archive is still
diluting crawl budget and splitting signals with the evergreen pages that own the same queries
(`/payment-calendar`, `/dates/[month]`, `/status-check`, the guides and decline pages).

The rule agreed for this program: **no page is deleted or redirected until the owner has approved
the specific row.** This document is that approval list.

## How to read the recommendations

| Action | Meaning | SEO effect |
| --- | --- | --- |
| **Keep** | Leave as a live, indexed page. | No change. |
| **Keep + cross-link** | Keep, but add an internal link to the best evergreen page. | Sends the news page's authority to the target. |
| **Merge → 301** | Retire the URL, 301 it to the evergreen page that already answers the query. | Consolidates signals; removes a thin duplicate. |
| **Noindex (de-list)** | Keep the URL reachable but add `noindex, follow` and drop it from the sitemap/hub. Used when the post is thin/time-bound but some people may still land on it. | Removes it from the index without a 301 chain. |
| **Already 301 (verify)** | Already redirected in `next.config.js`. | No action; listed for completeness. |
| **Keep (review canonical)** | Keep, but check for overlap with a dedicated page and consider a canonical. | Optional. |

## Summary

- **Keep:** 19
- **Keep + cross-link:** 2
- **Merge → 301:** 11
- **Noindex (de-list):** 1
- **Already 301 (verify):** 6
- **Total:** 37

> **Pre-existing note (found during apply):** four records — `update-2026-023`,
> `update-2026-024`, `update-2026-028` and `update-2026-029` — were **already `noindex: true`**
> in the data before this pass. So "Keep" for 024/028/029 means *unchanged* (they stay noindex
> and already contain the suggested internal links); `update-2026-023` was already hidden too,
> and the 301 still consolidates any direct links into the decline page.

## The table

| Page | Published | Type | Words | Recommendation | Destination | Rationale |
| --- | --- | --- | --- | --- | --- | --- |
| `/updates/sassa-january-2027-payment-dates` — SASSA January 2027 Payment Dates: 5, 6, 7 and 8 January | 2026-12-09 | news | 231 | **Keep** | — | Unique, substantive, still relevant. |
| `/updates/sassa-festive-office-closures-2026` — SASSA Offices Close 28 December, Reopen 4 January 2027 | 2026-12-09 | news | 322 | **Keep** | — | Unique, substantive, still relevant. |
| `/updates/update-2026-038` — SASSA SRD R370 Payment Dates for October 2026: 22 and 23 October Confirmed | 2026-10-22 | news | 973 | **Merge → 301** | /dates/october-2026 | October SRD 22/23 announcement. Substantive, but duplicates the month page's permanent record. |
| `/updates/update-2026-november-dates-confirmed` — SASSA Confirms Revised November 2026 Grant Payment Dates | 2026-10-14 | news | 593 | **Merge → 301** | /dates/november-2026 | November revised-date statement; the month page carries the final confirmed dates. |
| `/updates/update-2026-foster-child-1300` — Foster Child Grant Rises to R1,300 a Month from October 2026 | 2026-10-13 | news | 377 | **Keep** | — | Unique, substantive, still relevant. |
| `/updates/update-2026-november-review` — October 2026 Grants Paid — SASSA Was Reviewing the November Payment Dates (Now Confirmed) | 2026-10-12 | news | 433 | **Merge → 301** | /dates/november-2026 | Superseded by the 14 Oct confirmation; title even says 'Now Confirmed'. |
| `/updates/update-2026-sassa-grant-controls` — SASSA Tightens Grant Controls — What the 'Integrity' Checks Mean for Your Grant | 2026-10-09 | news | 499 | **Keep** | — | Unique, substantive, still relevant. |
| `/updates/update-2026-payment-method-changes` — SASSA Urges Beneficiaries to Stop Changing Payment Details So Often | 2026-10-07 | news | 248 | **Keep (thin watchlist)** | — | 248 words, current; re-check in 60 days. |
| `/updates/update-2026-037` — SASSA Confirms September 2026 SRD Payment Dates: 23 & 25 September | 2026-09-22 | news | 362 | **Merge → 301** | /dates/september-2026 | September SRD batch announcement; same query intent as the month page. |
| `/updates/update-2026-sassa-digital-services` — SASSA Expands Digital Services: WhatsApp Channels, Office Kiosks and Free Wi-Fi | 2026-09-18 | news | 323 | **Keep** | — | Unique, substantive, still relevant. |
| `/updates/update-2026-srd-court-sca` — SRD Grant Court Case: SCA Hears the Appeal, Judgment Reserved | 2026-08-26 | news | 455 | **Keep** | — | Unique, substantive, still relevant. |
| `/updates/update-2026-036` — SASSA Confirms September 2026 Payment Dates - Older Persons Paid 2 September | 2026-08-20 | news | 409 | **Merge → 301** | /dates/september-2026 | Time-bound monthly date announcement; the evergreen month page now holds the confirmed September dates. |
| `/updates/update-2026-035` — SASSA Dismisses 14 Eastern Cape Officials for Fraud and Corruption — R3 Million Under Recovery | 2026-08-10 | news | 337 | **Keep** | — | Unique, substantive, still relevant. |
| `/updates/update-2026-033` — Postbank Black Card Migration: Gold Cards No Longer Work, Replacements Still Free | 2026-07-29 | alert | 439 | **Keep** | — | Unique, substantive, still relevant. |
| `/updates/update-2026-031` — SASSA WhatsApp Self-Service Launched | 2026-07-28 | update | 336 | **Keep** | — | Unique, substantive, still relevant. |
| `/updates/update-2026-034` — SASSA August 2026: Grant Review Payments on 7 August — What to Know | 2026-07-28 | update | 226 | **Noindex (de-list)** | — | 226-word August review-day post; time-bound, no evergreen value. |
| `/updates/update-2026-029` — SASSA SRD R370 vs Child Support Grant 2026: Which One Should You Apply For? | 2026-07-24 | update | 630 | **Keep** | — | SRD vs Child Support comparison, unique depth. |
| `/updates/update-2026-028` — SASSA SRD Decline Reasons 2026: Complete Guide to All 8 Decline Codes & How to Fix Each One | 2026-07-24 | update | 1191 | **Keep (review canonical)** | — | 1,191-word decline guide; overlaps /decline-reason/* but is the best single explainer. |
| `/updates/update-2026-027` — SASSA Confirms August 2026 Payment Schedule — Older Persons Paid 4 August | 2026-07-23 | news | 306 | **Already 301 (verify)** | see next.config.js | Redirects to an evergreen page; filtered from hub/sitemap. No action needed. |
| `/updates/update-2026-024` — SASSA Grant Comparison 2026: Which Grant Should You Apply For? SRD vs Old Age vs Disability vs Child Support | 2026-07-07 | update | 334 | **Keep + cross-link** | — | Grant comparison; link to /guides/grant-comparison-overview. |
| `/updates/update-2026-023` — Income Source Detected: The #1 Reason SRD Grants Are Declined — Complete Fix Guide | 2026-07-05 | alert | 351 | **Merge → 301** | /decline-reason/income-source-detected | Duplicates the dedicated income-source decline page. |
| `/updates/update-2026-022` — SASSA July 2026 Payment Dates: Mid-Year Grant Schedule — SRD Batches 25-31 July | 2026-07-02 | news | 309 | **Already 301 (verify)** | see next.config.js | Redirects to an evergreen page; filtered from hub/sitemap. No action needed. |
| `/updates/update-2026-020` — SRD Applications Declined in June 2026: Common Reasons & How to Appeal | 2026-06-17 | alert | 340 | **Merge → 301** | /guides/appeal-guide | June decline recap; evergreen handling lives in the appeal + decline pages. |
| `/updates/update-2026-019` — New SASSA Self-Service Portal 2026: Life Certification, Profile Updates & Grant Reviews Go Digital | 2026-06-10 | news | 282 | **Keep** | — | Unique, substantive, still relevant. |
| `/updates/update-2026-018` — SASSA June 2026 Payment Dates: Winter Payment Schedule Confirmed — SRD Paid 24-30 June | 2026-06-03 | news | 310 | **Already 301 (verify)** | see next.config.js | Redirects to an evergreen page; filtered from hub/sitemap. No action needed. |
| `/updates/update-2026-017` — Moya App Offers Free SASSA SRD Status Checks and Banking Updates — Not Appeals | 2026-05-22 | news | 283 | **Keep** | — | Unique, substantive, still relevant. |
| `/updates/update-2026-016` — Stokvel Payouts Triggering SRD Declines: How to Challenge the Decision | 2026-05-15 | update | 332 | **Keep + cross-link** | — | Unique stokvel angle; link to /guides/stokvel-e-wallet. |
| `/updates/update-2026-015` — SASSA Payment Dates May 2026: Full Schedule for Old Age, Disability & Children's Grants | 2026-05-08 | news | 281 | **Already 301 (verify)** | see next.config.js | Redirects to an evergreen page; filtered from hub/sitemap. No action needed. |
| `/updates/update-2026-014` — Budget 2026: SRD Grant Funding Confirmed — Grant Amounts Increase April 2026 | 2026-05-02 | news | 302 | **Keep** | — | Unique, substantive, still relevant. |
| `/updates/update-2026-013` — SASSA Confirms March 2026 Payment Schedule - Older Persons Paid First | 2026-02-22 | news | 183 | **Already 301 (verify)** | see next.config.js | Redirects to an evergreen page; filtered from hub/sitemap. No action needed. |
| `/updates/update-2026-010` — SASSA Grant Suspensions During 2026 Integrity Checks – What You Need to Do | 2026-02-10 | alert | 242 | **Merge → 301** | /guides/grant-verification-process | Duplicates the integrity/verification guide (same destination as 030). |
| `/updates/update-2026-011` — Guide: How to Resolve SASSA 'Bank Account Verification Failed' Errors | 2026-02-09 | update | 220 | **Merge → 301** | /guides/bank-details-pending-fix | Duplicates the bank-details-pending fix guide. |
| `/updates/update-2026-012` — February 2026 Payment Cycle: SASSA Reports Successful First Week of Distributions | 2026-02-08 | news | 166 | **Merge → 301** | /payment-calendar | 166-word February distribution recap; thin and time-bound. |
| `/updates/update-2026-001` — SASSA February 2026 Grant Payment Dates Confirmed – Full Schedule Here | 2026-01-23 | news | 258 | **Already 301 (verify)** | see next.config.js | Redirects to an evergreen page; filtered from hub/sitemap. No action needed. |
| `/updates/update-2026-002` — SASSA SRD R370 Grant: Mandatory Biometric Verification Rolled Out Nationwide | 2026-01-22 | alert | 231 | **Keep** | — | Unique, substantive, still relevant. |
| `/updates/update-2026-003` — How to Check Your SASSA Status Online in 2026: Official Portal and Alternative Links | 2026-01-21 | update | 243 | **Merge → 301** | /guides/official-sassa-portal-guide | Duplicates the official-portal how-to guide. |
| `/updates/update-2026-004` — SASSA Foreign National Eligibility 2026: New Guidelines for Special Permit Holders | 2026-01-20 | news | 220 | **Keep** | — | Unique, substantive, still relevant. |

## Shipped 301 map (applied 9 December 2026)

All eleven added to `next.config.js` **and** `REDIRECTED_UPDATE_IDS` in `src/lib/updates.ts`.
Verified in `.next/routes-manifest.json` — every source returns **301**; every destination
resolves 200 and already carries the retired facts.

| From (301) | Before `<title>` | To (200) | Destination `<title>` |
| --- | --- | --- | --- |
| `/updates/update-2026-036` | SASSA September 2026 Dates (Archive) | `/dates/september-2026` | SASSA September 2026 Grant Payment Dates \| SASSA Help Hub |
| `/updates/update-2026-037` | SASSA Confirms September 2026 SRD Payment \| SASSA Help Hub | `/dates/september-2026` | SASSA September 2026 Grant Payment Dates \| SASSA Help Hub |
| `/updates/update-2026-038` | SASSA SRD R370 Payment Dates October 2026: 22–23 October | `/dates/october-2026` | SASSA October 2026 Grant Payment Dates \| SASSA Help Hub |
| `/updates/update-2026-november-dates-confirmed` | SASSA November 2026 Grant Dates: Election Clash | `/dates/november-2026` | SASSA November 2026 Dates: Election Clash \| SASSA Help Hub |
| `/updates/update-2026-november-review` | October 2026 Grants Paid — SASSA \| SASSA Help Hub | `/dates/november-2026` | SASSA November 2026 Dates: Election Clash \| SASSA Help Hub |
| `/updates/update-2026-012` | February 2026 Payment Cycle: SASSA Reports \| SASSA Help Hub | `/payment-calendar` | SASSA Payment Dates December 2026 & January 2027 \| SRD R370 |
| `/updates/update-2026-003` | How to Check Your SASSA Status Online \| SASSA Help Hub | `/guides/official-sassa-portal-guide` | The Official SASSA Websites: SRD Portal \| SASSA Help Hub |
| `/updates/update-2026-011` | Guide: How to Resolve SASSA 'Bank Account \| SASSA Help Hub | `/guides/bank-details-pending-fix` | How to Fix 'Bank Details Pending' on SASSA \| SASSA Help Hub |
| `/updates/update-2026-010` | SASSA Grant Suspensions During 2026 \| SASSA Help Hub | `/guides/grant-verification-process` | SASSA Grant Reviews & Suspension \| SASSA Help Hub |
| `/updates/update-2026-023` | Income Source Detected: The #1 Reason SRD \| SASSA Help Hub | `/decline-reason/income-source-detected` | SASSA Decline Reason: 'Income Source \| SASSA Help Hub |
| `/updates/update-2026-020` | SRD Applications Declined in June 2026 \| SASSA Help Hub | `/guides/appeal-guide` | SASSA Appeal 2026: Declined Grant Steps \| SASSA Help Hub |

## Shipped noindex

| URL | Before | After |
| --- | --- | --- |
| `/updates/update-2026-034` | `SASSA August 2026: Grant Review Payments \| SASSA Help Hub` — indexable | `robots: noindex, follow`; delisted from `/updates` hub and sitemap. H1 unchanged: *SASSA August 2026: Grant Review Payments on 7 August — What to Know* |

## Verification after shipping

- `npx tsc --noEmit` clean; `npm run validate:content` 0 errors; `npm run build` succeeds.
- Sitemap: **198 → 187** URLs (11 redirects + 034 noindex removed from the index; 023 was
  already noindex so its URL was already absent).
- `/updates` hub: all 12 URLs delisted; every other post unchanged.
- Destinations `/dates/september-2026`, `/dates/october-2026`, `/dates/november-2026`,
  `/payment-calendar`, `/guides/official-sassa-portal-guide`, `/guides/bank-details-pending-fix`,
  `/guides/grant-verification-process`, `/guides/appeal-guide`,
  `/decline-reason/income-source-detected` all exist in the build and contain the retired facts
  (checked for the specific dates before redirecting).
- `/status-check` was not touched.

## Risks / notes

- 301-ing eleven URLs into a handful of pages is consolidation; watch indexing after deploy and
  do not stack more prunes on top without a fresh look.
- `update-2026-028` (1,191 words) genuinely overlaps the `/decline-reason/*` cluster. It was
  already `noindex`; keep it and, if later canonicalised, canonicalise toward the decline hub.
- Older redirected entries remain in `updates.json`. They are harmless (filtered everywhere) but
  could be cleaned up in a later housekeeping pass — not part of this approval.
