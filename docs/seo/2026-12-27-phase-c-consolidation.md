# Phase C consolidation, schema cleanup and 2027 readiness

**Prepared:** 27 December 2026
**Repo:** `H:\2026\SHH\shh` (`main`, pushed to `origin/main` at `5bd9074`)
**Scope:** Phase C of `2026-12-12-recovery-assessment.md` plus 2027 date-readiness fixes.
No URLs were removed or redirected; no title, canonical or robots changes were made on
money pages.

---

## 1. What was investigated

- **HowTo schema:** `howToSchema()` was still emitted by four templates
  (`/appeals/[step]`, `/banking/[slug]`, `/decline-reason/[slug]`, `/guides/[id]`), even
  though Google retired HowTo rich results in September 2023 and the money page had
  already dropped it. `/guides/[id]` emitted FAQPage + BreadcrumbList but no Article schema.
- **Sitemap consolidation:** `src/app/sitemap.ts` emitted every month in
  `payment-schedule-forecast.json` (all 7: September 2026 to March 2027), including months
  that have fully ended. The sitemap had no revalidation export, so past-month filtering
  needed an explicit refresh interval.
- **`/payment-calendar` schema:** its `paymentScheduleSchema()` emitted `Event` entries for
  every forecast month, including past months.
- **Date helpers:** `isMonthPast(month, year)` compared a 1-based month against the
  0-based `Date.getMonth()`, which would treat the previous month as current.
  `getDisplayedMonth()` fell back to `forecast[0]` (September 2026) if the current month
  was ever missing from the forecast, which would point visitors backwards after March 2027.
- **2027 copy:** `/status-check` rendered a hardcoded December 2026 SRD processing notice
  inside a block titled with the dynamic `${currentMonthYear}`, so from 1 January 2027 the
  heading and body would disagree.
- **`public/llms.txt`:** listed the older SRD WhatsApp line only and the unverified legacy
  `*134*7737#` USSD code, inconsistent with `canonical-facts.json` and site-wide contact copy.
- **No fresh GSC data:** no Search Console API/export was available this session, so no
  post-15-December query or position numbers are claimed.

## 2. What changed

### Commit `4567e2c` — schema cleanup

- Removed `howToSchema()` calls and unused imports from:
  - `src/app/appeals/[step]/page.tsx`
  - `src/app/banking/[slug]/page.tsx`
  - `src/app/decline-reason/[slug]/page.tsx`
  - `src/app/guides/[id]/page.tsx`
- Removed the now-unused `howToSchema()` builder from `src/lib/schema.ts`.
- Added `articleSchema()` to `/guides/[id]` (headline, description, author from
  `guides.json`, `dateModified = lastUpdated`, canonical path, publisher/mainEntityOfPage).
  Existing FAQPage and BreadcrumbList remain unchanged.
- Other pages already carried Article/Breadcrumb/FAQ schema; they were left alone.

### Commit `5bd9074` — Phase C consolidation + 2027 readiness

- `src/lib/config.ts`: fixed `isMonthPast()` to compare against the 1-based current month.
- `src/app/sitemap.ts`:
  - Retires fully past `/dates/*` months from the sitemap while keeping the routes
    reachable and indexable. On 27 Dec 2026 this removes `september-2026`,
    `october-2026` and `november-2026`; `december-2026` through `march-2027` remain.
  - Added `export const revalidate = 900` so the list refreshes without a redeploy (e.g.
    `december-2026` rolls off on 1 January 2027).
- `src/app/payment-calendar/page.tsx`: structured-data `Event` entries now include only the
  current and upcoming months; the visible month comparison grid still shows all months.
  `/payment-calendar` already has `revalidate = 900`.
- `src/lib/payment-schedule.ts`: `getDisplayedMonth()` fallback now selects the nearest
  current/future forecast month, or the most recent month, instead of always the first
  (oldest) entry.
- `src/app/status-check/page.tsx`: replaced the hardcoded December 2026 notice with a
  data-driven notice from the current month's forecast entry:
  - confirmed SRD month: shows that month's confirmed processing window;
  - unconfirmed SRD month (e.g. January 2027 on 1 January): explicitly says not yet announced;
  - no forecast entry: generic official-portal guidance.
  The December 2026 render still shows `Monday 21, Tuesday 22 & Wednesday 23 December`.
- `public/llms.txt`: aligned WhatsApp/USSD facts with `canonical-facts.json`
  (`082 601 0111` self-service, older SRD line `082 046 8553`; removed unverified `*134*7737#`).

### Routes materially affected

`/status-check`, `/payment-calendar`, `/guides/[id]` (48 guides), `/appeals/[step]`,
`/banking/[slug]`, `/decline-reason/[slug]`, `/sitemap.xml`, `/dates/[month-year]`
(sitemap listing only; all seven URLs still return 200).

## 3. Verification

Local checks on 27 December 2026:

- `npx tsc --noEmit`: clean.
- `npm run lint`: 0 errors, 82 warnings (pre-existing unused/`any` warnings; no errors).
- `npm run validate:content`: 0 errors, 5 stale-governance warnings
  (`september-2026`, `october-2026`, `november-2026`, `february-2027`, `march-2027`).
- `npm test`: 4/4 passing.
- `npm run build`: succeeds, 274 static pages generated.
- Local production server (`next start`, port 3100):
  - `/sitemap.xml`: 200, **187 URLs** (live pre-change had 190), 0 duplicates; `/dates/`
    entries are `december-2026`, `january-2027`, `february-2027`, `march-2027` only.
  - All seven `/dates/*` routes still 200 with self-canonical and `index, follow`.
  - `/status-check`: 200, canonical `https://www.sassahelphub.co.za/status-check`,
    `index, follow`, JSON-LD `FAQPage` + `BreadcrumbList` (no `HowTo`); notice renders
    `For December 2026 ... Monday 21, Tuesday 22 & Wednesday 23 December`.
  - `/payment-calendar`: 200, canonical `/payment-calendar`, `index, follow`, JSON-LD
    `BreadcrumbList`, `FAQPage`, `ItemList`; 17 `Event` entries, no September 2026 event.
  - `/guides/apply-sassa-grants`: 200, `index, follow`, JSON-LD includes Article, FAQPage,
    BreadcrumbList. Noindex legacy guide `/guides/affordable-data-bundles-south-africa`
    remains 200 with `noindex, follow`.
  - `/appeals/how-to-appeal`, `/banking/bank-transfer`,
    `/decline-reason/existing-sassa-grant`: 200, JSON-LD Article/Breadcrumb/FAQ only, no HowTo.
  - Internal link crawl on these routes: 83 unique internal links; 82 returned 200, one
    (`/updates/update-2026-november-dates-confirmed` from the November 2026 page) is an
    intentional configured 301 to `/dates/november-2026`, which returns 200.

## 4. Deployment status

- **Pushed:** `origin/main` updated from `609e463` to `5bd9074`
  (includes `165fb8f` from 12 December plus the two commits above).
- **Live production verified unchanged after push:** `https://www.sassahelphub.co.za`
  still serves the 18 December state — live `/sitemap.xml` has 190 URLs including
  September/October/November 2026, live `/status-check` still contains the old hardcoded
  December notice, and live `/payment-calendar` still includes the September event.
- **`/api/deployment-status` still returns HTTP 503** on the live host, so the commit
  actually deployed cannot be confirmed. Deployment is **not** claimed as successful.
  The owner/host must trigger or allow the hCode deploy and then re-check the live routes.

## 5. Remaining blockers

1. **Production deploy not confirmed** — `main` is pushed but live content is stale and
   `/api/deployment-status` returns 503. Until deployed, none of these changes affect traffic.
2. **No fresh GSC data** — no Search Console API/export was available; Phase A measurement
   (post-15 Dec positions/CTR) is still missing. The `/status-check` R350 bridge title test
   was deliberately not started without that measurement.
3. **Author profile URLs** — `AUTHOR_CONFIG.sameAs` remains empty; real profile URLs are
   needed for Phase B (never invent them).
4. **Hosting/DNS asymmetry** — apex `A` record via Caddy vs `www` CNAME via Cloudflare was
   flagged in the 12 December assessment; owner action.
5. **Forecast coverage** — `payment-schedule-forecast.json` currently ends at March 2027.
   April 2027 onward needs official dates added before the site can show them; the new
   display fallback prevents showing September 2026, but the data should be extended in
   advance of April. February/March 2027 SRD dates remain projected (TBC) and their
   governance `lastVerified` is stale (`2026-11-12`), requiring official re-verification.
6. **Unmerged remote branch** — `origin/seo/recovery-dec-2026` (6 commits from 21 Dec)
   modifies `/status-check` and `faqs.json` independently and has not been merged or
   reviewed against the pushed `main`; merge/rebase or close as a deliberate decision.
7. **Search Console indexing lag** — sitemap changes will not affect Google until the next
   crawl/read; no ranking result is promised.

## 6. GSC baseline and priority keywords

No fresh export was supplied this session. The baseline below is from the 12 December
assessment (`docs/seo/2026-12-12-recovery-assessment.md`), GSC web export covering
**13 November – 10 December 2026** (28 days):

| Metric | Baseline |
|---|---:|
| Clicks | 8,215 (293/day) |
| Impressions | ~481,000 |
| Last 7 days | 588 clicks (84/day) |
| `/payment-calendar` | 1,421 clicks / 248,802 imp / 0.57% CTR / pos 8.86 |
| `/status-check` | 4,634 clicks / 114,330 imp / 4.05% CTR / pos 11.93 |
| `/` | 722 clicks / 38,758 imp / 1.86% CTR / pos 11.10 |
| `sassa status check` | pos 17.43, CTR 8.47% |
| Queries in top 3 | 41 (target 80+) |
| Top-3 / 4–10 / 11–20 / 21–30 queries | 41 / 464 / 427 / 53 |

Priority keywords to track: `sassa status check`, `srd status check`,
`sassa payment dates for december 2026` (now shifting to `sassa payment dates for
january 2027`), `sassa grant dates for december 2026` (and January 2027), `sassa payment
dates`, `sassa status check 2026` / `2027`, `srd grant status check`, `sassa pay days`,
plus the R350/R370 bridge terms. Competitor set from the assessment: `srdstatustool.co.za`,
`checkgrantstatus.co.za`; broader user-listed set includes `vsrd.co.za`,
`sassasrdstatuscheckdates.co.za`, `sassa-status.web.za`, `sassagrants.co.za`,
`allsassa.com`.

## 7. Measurement plan

1. **Before judging SEO, verify deployment:** confirm `/api/deployment-status` returns
   `{"commit":"5bd9074"}` (or later), then check live `/sitemap.xml` has 187 URLs and no
   past `/dates/*` entries, live `/status-check` shows the data-driven notice and no HowTo,
   and live `/payment-calendar` has no September 2026 Event.
2. **Record a fresh baseline (day 0):** pull GSC Pages + Queries for 28 days and 7 days
   immediately after deploy, segmented for `/status-check`, `/payment-calendar`, `/`, and
   the four `/dates/*` months still indexed.
3. **7-day check:** compare `/payment-calendar` CTR against the 0.57% baseline (target
   ≥2.5% by mid-January), `sassa status check` average position against 17.43 (target ≤12),
   and top-3 query count against 41 (target 80+).
4. **Indexing watch:** confirm Google drops past-month `/dates/*` URLs from its indexed
   set over 2–4 weeks (they remain reachable, not redirected), and check no valid page is
   mistakenly dropped from the sitemap; the 4 remaining date pages should stay indexed.
5. **Single-variable test after data:** once Phase A/current GSC data is available, test the
   `/status-check` R350/350 title bridge as one isolated change for 7 days, then keep or
   revert on measured CTR/position. No other title changes at the same time.
6. **Authority (Phase B):** add real author profile URLs to `sameAs` once supplied; seek
   +5 real referring domains by mid-January (dated news posts, community/publisher pickups).
7. **Hygiene:** keep `validate:content` at 0 errors; refresh forecast governance fields
   only when official SASSA announcements exist; extend forecast data before April 2027.
