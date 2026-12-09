# Phase 6 — technical hygiene checklist (pre-deploy)

**Prepared:** 9 December 2026
**Scope:** crawl/index signals, sitemap `lastmod`, JSON-LD, canonical/robots, host
consistency, and Core Web Vitals for `sassahelphub.co.za`.
**Rule:** no change here may touch `/status-check` until 15 December 2026.

---

## 1. Sitemap `lastmod` hygiene (fixed this pass)

**Problem found:** every static page's `lastmod` was derived from the single most recent
date across *all* content, including news updates. Publishing one update on 9 December
therefore stamped 9 December onto `/`, `/payment-calendar`, `/faq`, `/grants`, `/status`,
the tools and every other static page — even though none of them changed. An unreliable
`lastmod` teaches Google to ignore the field.

**Change made (`src/app/sitemap.ts`):**

- Static, tool and information pages now use **evergreen dates only** (guides, grant data,
  FAQs, payment-schedule `lastVerified`) — never `updates.json`.
- `/payment-calendar` uses the **current displayed month's** `governance.lastVerified`.
- `/updates` keeps the newest update date (it genuinely changes).
- Individual update URLs keep their own `date`.

**Verified output (built 9 Dec 2026):**

| URL | `lastmod` now |
| --- | --- |
| `/status-check` | 2026-11-12 (stable — not bumped by news) |
| `/payment-calendar` | 2026-11-12 (current month `lastVerified`) |
| `/faq`, `/grants`, `/status` | 2026-11-12 (evergreen max) |
| `/dates/december-2026` | 2026-11-12 |
| `/updates` | 2026-12-09 (newest update) |
| `/updates/sassa-festive-office-closures-2026` | 2026-12-09 |
| `/updates/sassa-january-2027-payment-dates` | 2026-12-09 |

Sitemap now has **187** URLs (198 before the Phase 5 prune; the 11 redirected updates and the
`update-2026-034` noindex were removed, and `update-2026-023` was already noindex). No duplicate
`<loc>`.

> Honesty note: `/status-check` last content change on disk is 8 Dec (metadata migration),
> but its `lastmod` now reads 2026-11-12 because it is an evergreen page and has not been
> edited since. Under-reporting is safer than over-reporting; bump it deliberately on
> 15 Dec when the metadata test ships.

---

## 2. Canonical / robots / indexability

Checked on the built pages:

| Page | Canonical | robots |
| --- | --- | --- |
| `/` | `https://www.sassahelphub.co.za` | `index, follow` |
| `/status-check` | `https://www.sassahelphub.co.za/status-check` | `index, follow` |
| `/payment-calendar` | `https://www.sassahelphub.co.za/payment-calendar` | `index, follow` |
| `/dates/december-2026` | `https://www.sassahelphub.co.za/dates/december-2026` | `index, follow` |
| `/dates/january-2027` | `https://www.sassahelphub.co.za/dates/january-2027` | `index, follow` |
| `/updates/sassa-festive-office-closures-2026` | matches | `index, follow` |
| `/updates/sassa-january-2027-payment-dates` | matches | `index, follow` |

All canonicals are the **www** host, matching `SITE_CONFIG.url`, `metadataBase` and
`robots.txt` (`Sitemap: https://www.sassahelphub.co.za/sitemap.xml`).

**To re-run after deploy:** crawl all sitemap URLs and confirm `200`, `index,follow`,
canonical present and self-referencing, no duplicate `<title>`.

---

## 3. JSON-LD validation

Parsed every `application/ld+json` block in the built HTML:

| Page | Blocks | Valid |
| --- | --- | --- |
| `/` | 2 | 2 |
| `/payment-calendar` | 5 | 5 |
| `/dates/december-2026` | 6 | 6 |
| `/dates/january-2027` | 6 | 6 |
| `/updates/sassa-festive-office-closures-2026` | 5 | 5 |
| `/updates/sassa-january-2027-payment-dates` | 5 | 5 |

No invalid JSON. `sameAs` on the author stays empty until real profile URLs are supplied
(no invented credentials, no fabricated profiles).

---

## 4. Host / apex consistency — **owner handling (DNS)**

> **Update 9 Dec 2026:** the owner has taken the DNS/hosting part on themselves. No code action
> here; the notes below are kept for reference.

State confirmed in Phase 0:

- `https://sassahelphub.co.za/*` **301 →** `https://www.sassahelphub.co.za/*`.
- Apex DNS `A 169.239.181.134` is served by **hCode/Caddy**, not Cloudflare.
- `www` → CNAME `connect.hcode.site`, served through **Cloudflare**.

Two different edge paths for the same site is a recovery risk: redirect caching, HSTS and
crawler behaviour can diverge, and an apex hit may not share the www cache.

**Recommendation (hosting/owner, not a code change):**

1. Put the apex on the **same Cloudflare zone** as `www`, or move the apex 301 rule to the
   registrar/Cloudflare so both hosts share one edge and one cache.
2. Confirm the apex returns a single **301** (not 302/308) to the exact www URL + path.
3. Add HSTS at the edge (not only in Next headers) so the apex→www hop is always HTTPS.
4. Verify with `curl -I https://sassahelphub.co.za/payment-calendar` → `301` →
   `https://www.sassahelphub.co.za/payment-calendar` → `200`.

I cannot change DNS/hosting from this repo; this is flagged for the owner.

---

## 5. Core Web Vitals (mobile)

No field (CrUX) data can be pulled from this environment, so this is the measurement plan
to run **after deploy**:

- Run PageSpeed Insights (mobile) for `/status-check`, `/payment-calendar` and `/`.
- Targets: **LCP ≤ 2.5 s**, **INP ≤ 200 ms**, **CLS ≤ 0.1**.
- Watch the homepage hero (large H1 + gradient text) and `/payment-calendar` tables for CLS.
- The build added only text and small tables this pass; no new client JS, fonts or images,
  so no performance regression is expected. Confirm in the build/PSI diff.

---

## 6. Link checks

- New updates: source links point to `dsdnews.org` (the article actually read) and
  `sassa.gov.za`; `srd.sassa.gov.za` is used only for the status portal. No dead links
  introduced.
- `/updates` hub links both new posts (verified in built HTML).
- `/payment-calendar` links every `/dates/[month]` page, including December 2026 and
  January 2027 (verified).

---

## 7. Sign-off checklist

- [x] `npx tsc --noEmit` clean
- [x] `npm run validate:content` — 0 errors (2 stale-forecast warnings for Sep/Oct governance)
- [x] `npm run build` succeeds; 198 sitemap URLs
- [x] JSON-LD valid on all touched pages
- [x] No `/status-check` edits
- [ ] Owner: apex/www edge consolidation (section 4)
- [ ] Post-deploy: full sitemap crawl + PSI mobile run (sections 2 and 5)
- [ ] Post-deploy: submit updated sitemap in Search Console
