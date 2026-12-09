# Phase 0 — Diagnosis of the 26 November 2026 traffic drop

**Site:** sassahelphub.co.za (canonical `https://www.sassahelphub.co.za`)
**Owner:** Lucky Cungwa · **Independent, not affiliated with SASSA**
**Prepared:** 9 December 2026
**Data:** Search Console export `sassahelphub.co.za-Performance-on-Search-2026-12-09.zip`
(web search, last 3 months, 8 Sep – 7 Dec 2026) + git history + live crawl of all 196 sitemap URLs.
**Scope:** diagnosis only. No content, metadata, redirect or config change was made in this phase.

---

## 1. What Search Console actually shows

| Date | Clicks | Impressions | CTR | Avg position | Note |
|---|---:|---:|---:|---:|---|
| 8 Nov | 8,640 | 305,844 | 2.82% | 8.0 | spike |
| 9 Nov | 8,707 | 355,617 | 2.45% | 7.2 | peak |
| 12 Nov | 385 | 45,978 | 0.84% | 10.1 | first collapse (the 12 Nov deploy) |
| 16 Nov | 326 | 24,205 | 1.35% | 8.2 | metadata restored |
| 19 Nov | 1,099 | 36,430 | 3.02% | 8.9 | recovery begins |
| 24 Nov | 580 | 26,408 | 2.20% | 9.9 | |
| 25 Nov | 396 | 19,171 | 2.07% | 9.9 | last "normal" day |
| **26 Nov** | **187** | **9,040** | 2.07% | 10.0 | **drop starts** |
| 27 Nov | 98 | 4,179 | 2.35% | 11.2 | |
| 28 Nov | 71 | 2,914 | 2.44% | 15.7 | positions collapse |
| 30 Nov | 58 | 3,702 | 1.57% | 13.9 | |
| 3 Dec | 42 | 3,529 | 1.19% | 9.9 | |
| 6 Dec | 53 | 2,500 | 2.12% | 18.0 | |
| 7 Dec | 67 | 2,698 | 2.48% | 14.1 | |

- Impressions fall **19,171 → 9,040 → 4,179 → 2,914** in four days (−85%).
- Average position weakens **9.9 → 15.7–18.0** across the whole property, not one page.
- Today is ~48 clicks/day against an October average of ~2,150 clicks/day (66,567 / 31). That is **~2% of October volume**.
- The 19–25 Nov "baseline" in the brief (721 clicks/day) was itself only a **partial recovery** from the 12 Nov collapse, so month-on-month comparisons understate the loss.

**Important:** the 19–25 Nov baseline is not the "good" version. October ran 5–40× higher. Recovery to 721/day would still be a fraction of the real pre-November level.

### Query-level facts (top 1,000 queries, 7.42M listed impressions)

- `srd status check` — 2,109,074 impressions, 0.99% CTR, position 10.0.
- R350/350 wording — **1,834,064 impressions = 24.7%** of listed impressions
  (e.g. `srd r350 status check` 296K, `350 status check` 285K, `srd status check r350` 247K,
  `sassa status check for r350 payment date` 242K, `sassa srd r350 status check` 114K).
- `using id number` wording — 141,111 impressions (1.9%): `370 status check using id number` 58K,
  `srd status check using id number` 57K.
- Payment-date queries with near-zero CTR: `sassa payment dates for november 2026` 157K @ 0.40%,
  `sassa november 2026 srd dates` 113K @ 0.13%, `sassa december 2026 payment dates` 43.7K @ 0.12%.

Neither the current `/status-check` title nor the 19–25 Nov title contained **R350 / 350**. "ID number" is in the description, not the title.

---

## 2. What changed in the code, 20–28 November

**On `main` (the production branch): nothing.** `git log main` shows no commit between
`e242a44` (16 Nov 14:59) and `7654a08` (29 Nov 19:30). The `/status-check` page was
byte-identical on 19, 20, 21 … 28 November.

The only commits in the 20–28 Nov window are on the **side branch**
`fix/restore-status-check-ranking-metadata`, and **neither is merged into `main`**
(verified: `git merge-base --is-ancestor 4291be8 main` → false):

| Commit | Date/time | Files | What it does | Relevance to the drop |
|---|---|---:|---|---|
| `0316793` "NOVEMBER MID UPDATE" | 26 Nov 06:00 | 55 | Changes `src/lib/seo.ts` title-clamping site-wide; favicons; defers AdSense/GA to `lazyOnload`; rewrites Navbar Tools dropdown to CSS-only; edits homepage, payment-calendar (+173 lines), HeroCarousel, AlertBanner; changes `middleware.ts` host handling; adds `experimental.agentUpgrade` to next.config | If this was deployed to production, it is a site-wide change landing on the drop date. **Deploy status is not recorded in the repo and cannot be confirmed from here.** |
| `4291be8` "FINAL NOVEMBER UPDATE" | 26 Nov 10:02 | 15 | Adds 4 link cards to `/status-check`; adds research files; edits `public/data/banking-methods.json`, `guides.json` | Cosmetic link addition; low risk. |

The 12 Nov collapse has the same shape (27 commits in one day) and recovered after the page and
metadata were restored (`33be090`, `e242a44`) — see `docs/SEO_CHANGELOG.md`. That history makes a
large 26 Nov batch a plausible repeat trigger **only if it was deployed to production**. Nothing in
the repo proves it was.

### Since the drop (recovery risk, not the trigger)

| Commit | Date | What it does |
|---|---|---|
| `7654a08` / `fb9b51a` / `00245ac` / `3122714` | 29–30 Nov | Cloudflare Workers migration, `workers.dev` host redirect, runtime/boundary fixes, sitemap read-path change |
| `3bed363` / `80356f9` / `9169918`… | 30 Nov | Netlify build config + TypeScript build fixes |
| `fbb958b` | **8 Dec** | Migrates hosting to **hCode / Host Africa**; **changes `/status-check` title + description**; rewrites `payment-calendar` (214 lines); moves sitemap JSON reads to `public-data`; middleware fil |
| `eba521b` | 1 Dec | related-link external flag fix |

So the site changed host **three times in ten days** (Netlify → Cloudflare Workers → hCode/Host Africa)
and `/status-check` was re-titled on **8 December** — after the drop. Any comparison of today's
ranking version against 19–25 Nov is therefore confounded.

---

## 3. `/status-check` — three-version diff (title, meta, H1, headings)

| | **A. 19–25 Nov (ranking)** `e242a44` | **B. 26 Nov branch** `4291be8` | **C. Today (live)** `fbb958b` |
|---|---|---|---|
| `<title>` | `SASSA SRD Status Check December 2026 \| SASSA Help Hub` | identical to A | **`SASSA SRD Status Check December 2026 — See Your Pay Day`** |
| Title length | 53 | 53 | 55 |
| Has R350/R370? | No (R370 in body only) | No | No |
| Has "ID number"? | No (description only) | No | No (description only) |
| `meta description` | `Check your SASSA SRD status for December 2026 with your ID number. Step-by-step guide for R370 approval, biometrics, bank verification, and payment dates.` (154) | identical to A | **`Enter your ID number and phone number to check your SASSA SRD R370 status for December 2026. See what Approved, Pending or Declined means and your pay date.`** (156) |
| `<h1>` | `SASSA Status Check December 2026` | identical | identical |
| H2 count | 12 | 12 | 12 |
| Body | baseline | +4 link cards in "find your situation" grid | baseline again (cards removed) |
| Internal links | 5 NextStepCard + quick links | +4 cards (`/banking/change-banking-details`, `/guides/srd-monthly-reconfirmation`, `/guides/sassa-back-pay-guide`, `/status/cancelled`) | baseline |
| Schema | HowTo + FAQPage + BreadcrumbList | identical | identical |
| Canonical | `/status-check` | same | same |
| robots | `index, follow` | same | `index, follow` |
| Ads | AdSense `afterInteractive` | AdSense + GA moved to `lazyOnload` | current layout (inline, afterInteractive per `layout.tsx`) |

**Conclusion for §3:** the 26 Nov branch did not change `/status-check` title, meta, H1 or headings.
The only title/meta change on the money page happened on **8 December** — twelve days after the drop.
There is **no query-coverage removal to restore** between 19–25 Nov and 26 Nov: the R350/350 and
"ID number" wording was missing from the title in *both* versions.

---

## 4. Technical verification (live, 9 Dec 2026)

| Check | Result |
|---|---|
| Apex `https://sassahelphub.co.za/status-check` | **301 →** `https://www.sassahelphub.co.za/status-check` ✅ |
| `http://www.…/status-check` | **301 →** `https://www.…/status-check` ✅ |
| `www` canonical tag | self-referencing on every checked page ✅ |
| `robots.txt` | `User-agent: * / Allow: /` + sitemap URL ✅ |
| `sitemap.xml` | 200, valid XML, **196 URLs**, `/status-check` present ✅ |
| Accidental `noindex` | **0 of 196** sitemap URLs ✅ |
| Non-200 sitemap URLs / canonical mismatches | **0 of 196** ✅ |
| Duplicate `<title>` across 196 pages | **0** ✅ |
| Titles > 60 chars (incl. brand suffix) | 22 (mostly `/status/*`, `/decline-reason/*`, `/updates/*`) — cosmetic, not the cause |
| DNS | apex `A 169.239.181.134` (Host Africa/hCode, Caddy, **not** Cloudflare-proxied); `www` → CNAME `connect.hcode.site` → Cloudflare |
| Hosting headers | apex 301 served by **Caddy**, `www` served by **Cloudflare → Next.js** (asymmetric paths) |
| Deployment identity | `/api/deployment-status` returns `{"error":"Deployment commit SHA is unavailable"}` — production commit cannot be proven |

The asymmetric DNS means the apex and the canonical `www` take **completely different network paths**.
It works, but it is fragile and makes crawl behaviour harder to reason about during a demotion.

Notable pre-existing on-page issues confirmed (Phase 2 material, not the cause):
- Homepage H1 is **"Navigate SASSA with Clarity"** — no "SRD status check" / "payment dates".
- Navbar shows a literal `/search` item and a raw WhatsApp channel URL as link text.
- `layout.tsx` still emits `meta keywords` and an author of **"SASSA Help Hub Editorial Team"**.
- `/updates/update-2026-038` is still indexable with an October title and numeric slug.

---

## 5. Findings (ranked)

1. **The 26 Nov drop is not explained by any change to `main`.** The production branch was frozen
   for 13 days (16–29 Nov). A page-level regression is therefore ruled out for `/status-check`:
   title, meta, H1, headings and body were identical on 25 and 26 November.
2. **The pattern is a site-wide demotion, not a page issue.** Impressions fell ~85% across the
   property and average position worsened by 4–8 places on *every* query class. That is the
   signature of a site-level quality/spam signal (the brief already anticipates a December spam
   update) — or of a crawl/hosting event — not of a single page's metadata.
3. **Most likely cause: algorithmic / site-reputation demotion.** The property has 196 indexable
   URLs, many structurally templated (`/status/*` 17, `/decline-reason/*` 11, `/sassa-offices/*`
   city pages, `/updates/*` numeric stubs, `/tools/*`). That is exactly the footprint spam updates
   target. A 26 Nov spam/core update landing is consistent with the exact date and the uniform loss.
4. **Second plausible cause: the 26 Nov branch batch was deployed to production.** It is the same
   shape as the 12 Nov collapse. This cannot be confirmed from the repo (Netlify deploy history
   only) and would not explain a *site-wide* position drop on its own, since it did not touch
   `/status-check` metadata.
5. **Hosting churn since 29 Nov is a recovery obstacle, not the trigger.** Three host migrations in
   ten days, a `workers.dev` redirect, an apex/`www` split across Caddy and Cloudflare, and a
   `/status-check` re-title on 8 Dec all muddy the signal Google is receiving. Any further change
   before the crawl settles risks extending the demotion.
6. **Seasonality is not the explanation.** November payment-date queries do decay in December, but
   the head `srd status check` query also lost ~90% of impressions and positions worsened site-wide.

### What the brief asked us to "restore"

Nothing was removed on 26 Nov. The real gaps are pre-existing and belong to Phase 2:
- **R350/350 is 24.7% of impressions and appears in no title.**
- **"ID number" is ~1.9% of impressions and appears in no title.**
- `/payment-calendar` loses the payment-date CTR war (0.6%) because the title is December-only
  while the highest-volume queries are still November/December date intent.

---

## 6. Recommended sequence (respecting the owner's guardrails)

1. **Do not touch `/status-check` before 15 December.** The page was last changed on 8 Dec; the
   brief's own rule is "at least 7 days after the last change." Changing it now would destroy the
   ability to attribute the next movement.
2. **Freeze hosting/DNS.** One host, one canonical path, no more migrations during the recovery
   window. Make the apex and `www` resolve through the same edge so Googlebot sees one origin.
3. **Fix trust/authorship first (Phase 1)** — it is independent of the ranking page and is the
   signal a spam demotion responds to: real named author, real bio, Person/Organization schema,
   visible "Written by · Updated · Sources".
4. **Then thin-content triage (Phase 5)** — the single highest-leverage spam-safety action. Approve
   the keep/merge/noindex/301 table *before* anything ships.
5. **Then the money-page metadata test (Phase 2) on 15 Dec**, one change at a time, with the R350
   and "ID number" bridge in the title, measured for 7 days against 19–25 Nov.
6. **Phases 3 and 4 only with sourced facts.** December/January permanent dates are already correct
   in `payment-schedule-forecast.json`; the SRD blocks must stay "expected, unconfirmed" until the
   owner supplies a cited announcement.

---

## 7. Measurement baseline to compare against

| Window | Clicks/day | Impressions/day | Avg position |
|---|---:|---:|---:|
| 19–25 Nov (partial recovery) | 721 | 28,600 | ~9.5 |
| 26 Nov – 7 Dec | ~63 | ~3,900 | ~13.9 |
| October average | ~2,150 | ~160,000 | ~8.8 |

Compare weekly, Pages × Date, for `/status-check` and `/payment-calendar`. A single change should
be judged on 7-day impression and position movement, not on clicks alone (CTR is suppressed at
position 14+ even when the site is recovering).

---

## 8. Evidence index

- GSC export: `Chart.csv`, `Pages.csv`, `Queries.csv` (9 Dec 2026).
- Git: `git log --since=2026-11-15 --until=2026-12-02 --all`;
  `git merge-base --is-ancestor 4291be8 main` → **false**;
  `git diff --stat e242a44..fbb958b`.
- Live crawl: 196 sitemap URLs, 0 non-200, 0 noindex, 0 canonical mismatches.
- DNS: `Resolve-DnsName sassahelphub.co.za` / `www.sassahelphub.co.za`.
- Prior incident record: `docs/SEO_CHANGELOG.md` (2026-11-16 entry).
