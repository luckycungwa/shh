# Content risk audit — what the site actually contains

**Prepared:** 10 December 2026
**Method:** parsed every record in `public/data/*.json` (the real content source; rendered HTML is
client-hydrated), stripped URLs/tags/metadata, counted words per record, then cross-checked
records against each other for duplicated sentences and duplicated query intent.

## Corpus size

| Dataset | Records | Median words | Min | Max | Total words |
| --- | --- | --- | --- | --- | --- |
| guides.json | 42 | **864** | 141 | 3,014 | 36,602 |
| updates.json | 37 | 332 | 184 | 1,188 | 14,915 |
| status-meanings.json | 22 | **260** | 175 | 997 | 7,033 |
| faqs.json | 61 | 81 | 51 | 120 | 4,959 |
| banking-methods.json | 10 | **328** | 265 | 439 | 3,266 |
| appeals.json | 6 | 488 | 345 | 728 | 2,936 |
| decline-reasons.json | 12 | **228** | 198 | 252 | 2,670 |
| provinces.json | 9 | **177** | 154 | 226 | 1,659 |

The guides are genuinely deep (median 864 words). The problem is not the whole site — it is
four clusters where every page is the same length.

## The risk, cluster by cluster

**1. `decline-reasons` — 12 pages, 198–252 words each. Every page within a 54-word band.**
That uniformity is the signature of a generated template. For the December spam update this is
the single most exposed cluster on the site.

**2. `status-meanings` — 22 pages, 14 of them under 300 words (175–260).** Same shape, larger
cluster, and it overlaps `decline-reasons`.

**3. `province` — 9 pages, 154–226 words.** Thin, and they compete with the curated
`/sassa-offices` pages that already do this job better.

**4. `banking-methods` — 10 pages, 265–439 words.** Borderline: useful, but thin for their intent.

**5. Six out-of-scope thin guides (141–232 words):**

| URL | Words |
| --- | --- |
| `/guides/what-does-funeral-cover-cost` | 141 |
| `/guides/free-skills-courses-south-africa` | 171 |
| `/guides/ways-to-make-extra-income-south-africa` | 189 |
| `/guides/compare-financial-options-south-africa` | 190 |
| `/guides/funeral-cover-south-africa-comparison` | 202 |
| `/guides/affordable-data-bundles-south-africa` | 232 |

These are the "beyond SASSA" pages. They are the weakest content on the site and they are
off-topic — under a spam update, off-topic thin content dilutes topical authority.

**Exposure: 53 cluster pages + 6 guides = 59 of ~187 indexable URLs ≈ 32% of the site.**

## Duplicated query intent (cannibalisation)

Two pages target the same query, both indexable and both in the sitemap:

| Pair | Words |
| --- | --- |
| `/decline-reason/uif-registered` vs `/status/uif-registered` | 230 vs ~240 |
| `/decline-reason/nsfas-registered` vs `/status/nsfas-registered` | 208 vs ~215 |
| `/decline-reason/identity-verification-failed` vs `/status/identity-verification` | 248 vs 225 |
| `/decline-reason/invalid-bank-details` vs `/status/bank-details-pending` | 228 vs 206 |
| `/decline-reason/income-source-detected` vs `/status/source-limit-exceeded` | 252 vs ~230 |
| `/guides/income-source-detected-appeal` vs `/decline-reason/income-source-detected` | — |
| `/guides/funeral-cover-south-africa-comparison` vs `/guides/what-does-funeral-cover-cost` | 202 vs 141 |

Five to seven queries where we split our own relevance between two thin pages. No other
competitor gets to do this; we do it to ourselves.

## What is *not* a risk

- **Duplicate sentences:** only 6 sentences appear on 5+ records, and all are legitimate contact
  or rule boilerplate ("SASSA helpline 0800 60 10 11", "the tribunal must finalise an appeal
  within 90 days"). There is no AI-spun paragraph recycling across the site.
- **Guides depth:** median 864 words, 3,014-word maximum. This cluster is an asset.
- **Scaled office city pages:** already `noindex` unless curated (pre-existing rule).

## Honest status against the spam-update criteria

| Risk | Status |
| --- | --- |
| Anonymous / fake "editorial team" identity | **Fixed** (`ab06315`, `b342b7e`) |
| Duplicate news archive (12 posts) | **Fixed** (`5b05992`) |
| Fake freshness in sitemap `lastmod` | **Fixed** (`c948fa6`) |
| Uncurated templated office pages | **Already noindex** |
| Collecting ID / phone numbers | **None — verified** |
| **Thin templated clusters (59 pages, 32%)** | **NOT fixed** |
| **Duplicate query intent (5–7 pairs)** | **NOT fixed** |
| Authority / backlinks | **Not addressed — cannot be created in this repo** |

## Fix order (proposed)

1. **Merge the duplicate-intent pairs** — canonical or 301 the weaker page into the stronger one.
   Zero content loss, immediately removes 5–7 self-competitions. *(Highest value per risk.)*
2. **Consolidate `decline-reasons` into one deep hub** — a single "every SASSA SRD decline reason,
   explained" page at 2,500+ words, with the 3–4 highest-demand reasons kept as expanded pages.
   Retire the rest with 301s into the hub.
3. **Do the same for `status-meanings`**, keeping the statuses people actually search
   ("bank details pending", "referred", "identity verification", "cancelled") and folding the rest
   into a hub.
4. **Decide the 6 out-of-scope guides:** expand to 800+ words with a real SASSA link, or fold into
   one "money and banking basics for grant beneficiaries" piece, or noindex.
5. **`province` pages:** expand with real office and collection-point data, or noindex and let
   `/sassa-offices` carry the intent.

Steps 2–5 need one input to avoid deleting traffic blind: **GSC → Performance → Pages, last
90 days, exported.** Without it the safe default is: keep the longer, more specific page, merge
the rest.

## Status of the fix order — 11 December 2026

| # | Item | Status | What was actually done |
| --- | --- | --- | --- |
| 1 | Merge duplicate-intent pairs | **Done** 10 Dec | 5 pages 301'd into the stronger URL, `/decline-reasons` hub built. See `SEO_CHANGELOG.md`. |
| 2 | `decline-reasons` hub | **Done** 10 Dec | Hub at `/decline-reasons` (2,300 words); seven spokes kept and expanded to 401–509 words with five FAQs each. |
| 3 | `status-meanings` consolidation | **Done, differently** 11 Dec | The hub was **not** built. Each status is a distinct query — folding 22 of them into one page would recreate the cannibalisation step 1 removed. The 13 thinnest records were expanded instead (median 303 → 537 words, 4–6 status-specific FAQs each). |
| 4 | Six out-of-scope guides | **Done** 11 Dec | `noindex, follow`, out of the sitemap, search index and `/guides` hub. URLs stay live. Expanding them to 800+ words was rejected: they are off-topic by definition, and the site's scope is SASSA. |
| 5 | `province` pages | **Not thin — no change** | Checked before acting. Each province page renders the provincial grant grid, SRD challenges, the regional office, the district list and links to collection points (173–246 words of prose, but a lot of structured data). They target "SASSA grants in {province}", which `/sassa-offices/{province}` does not. Expanding them with invented local detail would be fabricated specificity; noindexing them would delete a working query set. Left as-is, deliberately. |

The GSC page-level export was never supplied, so every decision above was made on the
page's own content and the query it already ranks for, which is the audit's stated safe
default.
