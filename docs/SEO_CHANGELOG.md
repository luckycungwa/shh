# SEO changelog

A short record of on-site changes made for search visibility, so future sessions can
see what changed, why, and what the numbers looked like at the time. Nothing here
records a ranking result — only the change made and the evidence behind it.

## 2026-11-25 — December rollover: date pages, calendar and the grant guides

- **Uncommitted at time of writing.** Closes item 1 of §9 in
  `docs/SEO_TAKEOVER_REPORT_2026-11-22.md` ("roll to December before 1 Dec").
- **Why now:** the November SRD window ended on 25 Nov and the query
  `sassa december 2026 payment dates` already carried 43,615 impressions while
  `/dates/december-2026` had 1,126. `grantcare.co.za` had been titled for
  December since 22 Nov.
- **Source of the dates:** `public/data/payment-schedule-forecast.json` only —
  Older Persons Wed 2 Dec, Disability Thu 3 Dec, Children's Fri 4 Dec,
  additional/exception day Mon 7 Dec (all `status: confirmed`, verified
  2026-11-12 against SASSA's 2026/2027 annual schedule). December SRD is still
  `projected`, so every page says it has **not** been announced. No date in this
  change is invented.
- **Change:**
  - `src/app/payment-calendar/page.tsx` — the highlighted month was hardcoded to
    November, so the page went stale on the 1st of every month. It now derives the
    month from `getDisplayedMonth()` (same rule as the homepage strip: current
    month until its confirmed dates have passed or the 20th passes, then the
    next). Title, description, H1, the confirmed-dates block, the source line and
    the FAQ are all generated from that month's data, so the page rolls itself
    from now on. Meta moves from a static `metadata` export to `generateMetadata()`
    so it re-derives on ISR revalidation.
  - `src/app/dates/[month-year]/page.tsx` — title is now
    `SASSA Payment Dates {month}` for every month, the word order people search,
    identical to the November title that was hand-tuned on 22 Nov. Previously
    December rendered `SASSA December 2026 Grant Payment Dates`. Descriptions now
    lead with `SASSA {month} payment dates: …`.
  - `public/data/grants/*.json` — payment paragraphs moved from the October →
    November cycle to the November → December cycle, with the December date for
    each grant and links to `/dates/december-2026`:
    `old-age-pension` (2 Dec, plus FAQ and related link), `disability-grant`
    (3 Dec), `foster-child-grant` and `care-dependency-grant` (4 Dec),
    `war-veterans-grant` (2 Dec), and `srd-r370-grant` (payment-dates section
    retitled to December with SRD explicitly "not yet announced", November folded
    into the "confirmed dates" section, FAQ retitled and rewritten).
- **Not changed:** `/status-check` (already rolls through `getCurrentMonthLabel()`
  and is 72% of clicks), canonicals, redirects, `robots.txt`, sitemap logic,
  AdSense, privacy and disclaimer pages.
- **Timing, verified:** written and built on 25 Nov, still a November payment day, so
  `/payment-calendar` rendered November then. The next build, on 26 Nov, flipped it
  to December with no code change — title `SASSA Payment Dates December 2026 | Full
  Grant Calendar`, H1 `SASSA Payment Calendar: December 2026 Dates`, and a description
  built from the December rows. That is the whole point of the change: no future
  month needs a hand edit. Between deploys the flip also happens on the first ISR
  revalidation after midnight (`revalidate = 900`).
- **Verified:** `npm run build` passes (261 pages), `npm run lint` 0 errors,
  tests 3/3, `npm run validate:content` 0 errors. All six JSON files parse, 0
  mojibake, em-dash counts unchanged, and the diffs are one line per edited
  paragraph (the three files that store `<` as `\u003c` were spliced as raw text
  rather than re-serialised, to avoid reformatting them). Every changed page was
  also fetched from a production server and checked for the December date, the
  resolved `{{amount}}` placeholders and leaked escape sequences: 261 pages, 261
  unique titles, 0 mojibake, the only page without a canonical is
  `_global-error.html` (as before).

## 2026-11-23 — mobile performance: assets, deferred ads, less JS

- **Uncommitted at time of writing.** Target was 90+ on the mobile PageSpeed
  report; result is a large improvement that does not reach it, for reasons set
  out below.
- **Measured, not estimated.** Baseline was the production Lighthouse mobile run
  (47). "After" is Lighthouse v12 mobile against `next start` on the local
  production build, median of three runs, because the PSI API returned HTTP 429
  (`quota_limit_value: 0`) for this session. The two environments are not
  identical, so treat the delta as directional.

  | | Baseline (prod) | After (local, median of 3) |
  |---|---|---|
  | Performance | 47 | **74** |
  | LCP | 8.3 s | 3.69 s |
  | TBT | 590 ms | 590 ms |
  | Speed Index | 12.3 s | 2.69 s |
  | TTI | 18.8 s | 7.12 s |
  | Page weight | 3,565 KB | ~1,035 KB |

  Desktop scores 99 on the same build. With AdSense and GA4 blocked, mobile
  scores **83** — that is the ceiling of the page itself, before advertising.

- **Change:**
  - `public/favicon-{32,48,180,192,512}.png` generated from `logo.png`;
    `layout.tsx` `icons` no longer points at the 790px / 510 KB `/logo.png`.
    Every page was downloading half a megabyte to draw a 16px tab icon.
  - Hero photos: 900w and 1600w WebP + JPEG variants generated with `sharp`.
    `HeroCarousel.tsx` uses `<picture>`, mounts only the current and next slide,
    and marks slide 0 `fetchPriority="high"` / `decoding="sync"`. The four
    full-size JPEGs (~510 KB) no longer all download on first paint.
  - `page.tsx`: `preload()` from `react-dom` for the LCP image, so it lands in
    `<head>` rather than the streamed body; removed two `blur-3xl animate-float`
    circles and a full-screen `bg-shimmer` gradient that were being
    re-rasterised continuously.
  - `layout.tsx`: AdSense and GA4 moved from `afterInteractive` to `lazyOnload`.
    Ads still render on every page, just after the content paints.
  - `Navbar.tsx`: logo is a plain 6.9 KB `<img>` (the optimiser was decoding the
    510 KB source per request); the NextUI `Dropdown` replaced with a CSS
    hover/`focus-within` menu. `AlertBanner.tsx` rewritten in plain Tailwind
    (no NextUI `Alert`). Both were pulling framer-motion and the react-aria
    overlay stack into every page.
  - `next.config.js`: `experimental.optimizePackageImports` for
    `@nextui-org/react`, `react-icons` and `date-fns`.

- **Why it stops at 74 and not 90.** The page still ships ~862 KB of raw JS
  (react-dom ~384 KB, NextUI ~211 KB, framer-motion ~77 KB) and AdSense adds
  roughly 450 ms of blocking time on a 4×-throttled phone. Removing every
  third-party script only reaches 83. Getting to 90+ needs either a
  NextUI → Tailwind migration (framer-motion is pulled by `NextUIProvider`
  itself, the navbar and Button's ripple, so partial removal does not help) or
  loading ads only after interaction. Both are product decisions, not bug fixes,
  and neither was taken unilaterally.

- **Diagnosis worth keeping:** the observed LCP is 941 ms and the hero image
  loads in ~46 ms; the 3.7 s figure is Lighthouse's Lantern simulation
  penalising main-thread JS that runs *before* the paint. It is a CPU story, not
  a network one — which is why desktop is already 99.

- **Not changed:** `/status-check` output, canonicals, redirects, `robots.txt`,
  sitemap logic, GSC verification, AdSense placement, privacy and disclaimer
  pages. `decoding="sync"` on slide 0 was tried as an experiment and kept.

- **Verified:** `npm run build` passes (261 pages), `npm run lint` 0 errors /
  84 pre-existing warnings, tests 3/3, `npm run validate:content` 0 errors /
  1 warning. 261 unique titles, 0 mojibake, only `_global-error.html` lacks a
  canonical. No ranking or Core Web Vitals claim is made — field data needs
  Search Console after deploy.

## 2026-11-22 — site-wide title truncation fix + November date pages

- **Uncommitted at time of writing.** Full analysis in
  `docs/SEO_TAKEOVER_REPORT_2026-11-22.md`.
- **Reason:** two separate problems found while auditing the 20 Aug – 19 Nov 2026
  Search Console export.
  1. A systemic snippet bug: `clampTitle()` in `src/lib/seo.ts` measured the brand
     suffix inside the 60-char budget but only appended it when it already fit, so
     every title that needed shortening lost 13 characters of room and then got no
     brand at all. 27 titles were affected.
  2. The date pages were still written for October while the largest unserved query
     cluster on the site is December.
- **Baseline (Google Search Console, 20 Aug – 19 Nov 2026):** 130,007 clicks,
  8,926,850 impressions, 1.46% CTR, average position 9.1. 96.2% of clicks were
  mobile, 99.6% from South Africa, 64.8% of impressions sat at position 8–10.
- **Visibility collapse (context, not caused by these changes):** weekly clicks
  31,010 (6–12 Nov) → 3,073 (13–19 Nov) while average position barely moved,
  8.71 → 8.76. Daily clicks 8,707 (9 Nov) → 385 (12 Nov) → 1,099 (19 Nov, 3.02% CTR),
  so a partial recovery was already underway before this session. The same shape
  occurred on 31 Aug after `ba8a9ef`. Both coincide with large deploys and with
  Google's November 2026 core update; the cause is not established.
- **Change:**
  - `src/lib/seo.ts` — `clampTitle()` now shapes the page title to the full 60
    characters first and appends ` | SASSA Help Hub` only if it still fits. Cuts
    prefer a separator boundary, then a word boundary, and a quote-balance guard
    prevents a cut that would leave an unclosed quotation mark. `buildMetadata()`
    drops the brand suffix rather than overflow. The brand has effectively no
    search demand in this export (2 branded queries out of the top 1,000), so
    title space goes to the query, not the brand.
  - 10 dynamic-route metadata functions converted to absolute titles so the root
    layout template cannot double-suffix them: grants, guides, status,
    decline-reason, appeals, banking, province, sassa-offices (both levels), updates.
  - `src/app/dates/[month-year]/page.tsx` — November title and H1 changed to
    `SASSA Payment Dates November 2026`, description now leads with the dates, and
    the SRD paragraph corrected to the confirmed 23 and 25 November processing
    dates from `public/data/payment-schedule-forecast.json` (it previously carried
    stale text).
  - Description fixes on `/payment-calendar`, `/glossary`, `/status` and
    `/province/[slug]`; title/description fixes in `public/data/guides.json`,
    `public/data/grants/old-age-pension.json`, `public/data/grants/foster-child-grant.json`
    and `public/data/grants/srd-r370-grant.json` (that last page carries 167k
    impressions).
- **Not changed:** `/status-check` title, description or body — it is 72% of site
  clicks and was deliberately restored on 16 Nov; output verified byte-identical
  to the 16 Nov build. Canonicals, redirects, `robots.txt`, sitemap logic, GSC
  verification, AdSense, privacy and disclaimer pages are all untouched.
- **Known gap:** the November titles and descriptions are hardcoded, so the
  December rollover still needs doing. `grantcare.co.za` was already titled
  `SASSA Payment Dates December 2026` on 22 Nov. `/dates/december-2026` received
  1,126 impressions while the query `sassa december 2026 payment dates` generated
  43,615.
- **Verified:** `npm run build` passes (261 pages prerendered), `npm run lint`
  0 errors / 84 pre-existing warnings, tests 3/3, `npm run validate:content`
  0 errors / 1 warning. 0 titles over 62 characters and 0 duplicate titles across
  the build. All 196 sitemap URLs return 200. No ranking change is claimed — that
  needs Search Console confirmation after recrawl.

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
