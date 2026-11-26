# Competitor Keyword-Gap Research Report

**Client:** SASSA Help Hub — `www.sassahelphub.co.za`
**Research date:** 26 November 2026
**Prepared for:** the post-23/25-November SRD cohort content push and the January 2027 top-six goal
**Status:** research complete; **keyword-level GSC and volume data could not be obtained** (see §3)

---

## Executive summary

1. **Six competitor domains were supplied** (the brief heading says five; the domain list contains six). All six were crawled: **404 pages fetched, 398 usable keyword records**.
2. **`srd-check.com` is the broadest and most dangerous competitor**: 105 pages, 49 distinct intent themes, 90 pages over 2,500 words, and 10 themes no other competitor covers (including the December→January 34-day gap and the procurator cluster).
3. **`checkgrantstatus.co.za` is the strongest per page**: 64 pages, median 2,996 words, 55 pages over 2,500 words. It wins on "how to fix X" depth.
4. **Our content is roughly half their depth**: our median indexable page is **746 words**; competitors run **1,471–3,015**. We are not losing on titles alone — we are losing on coverage per intent.
5. **The single biggest structural gap is "change/update SASSA banking details": five of six competitors have a dedicated page; we have none.** Our bank pages explain how to *receive* a grant, and `/guides/bank-details-pending-fix` explains a *pending* state. Neither answers "how do I change my banking details".
6. **Thirteen intent themes are covered by two or more competitors and are missing or thin on our site.** They are listed in §6.
7. **Exact-phrase overlap between competitors is almost zero** — the only 2+ domain exact matches are legal pages (Privacy Policy, Disclaimer, Blog, Editorial Policy, Contact Us, Terms). Competitors target the same *intent* with different wording. Any keyword-gap method that relies on exact-phrase matching will under-report the gap; this report uses a curated intent taxonomy instead.
8. **No keyword volumes, difficulty, ranking positions or traffic are reported**, because no data source for them is connected. They are empty in the CSVs and labelled. **No number in this report is invented.**

**Bottom line:** the brief's instinct is correct. Improving existing pages alone cannot close a gap where competitors own an intent we have no page for. Four Tier-1 new pages plus six targeted improvements are justified now; the rest can wait for GSC data.

---

## 1. Objective and scope

Extract what the competitors actually publish, compare it with our real page inventory, and produce a defensible keyword-gap database that justifies (or refuses) new pages for this week's cohort:

> people who checked their SRD R370 status during the 23 and 25 November payment batches and are still working out what happens next — missing payments, delays, approved applications, banking problems, pending applications, December preparation.

This is a **research task**. No production file, URL, title, canonical, robots directive, sitemap or indexing setting was changed. No page was published. No commit was made.

---

## 2. Method

### 2.1 Competitor crawl

For each domain:

1. Read `robots.txt` and probe `/sitemap.xml`, `/sitemap_index.xml`, `/wp-sitemap.xml`, `/sitemap-index.xml`.
2. Follow sitemap indexes to leaf sitemaps (max 25 sitemaps per domain).
3. Fetch every discovered HTML URL (max 150 per domain), following redirects, with a 20-second timeout.
4. Parse `<title>`, meta description, canonical, all H1/H2/H3, robots noindex, and visible word count.
5. Fall back to homepage internal links where no sitemap yields URLs (needed for `sassagrants.co.za`).

**Result:** 404 pages fetched, all HTTP 200 except one `sassagrants.co.za` page. After removing RSS feeds, `/wp-json/` artefacts and duplicate homepages: **398 keyword records**.

### 2.2 Demand evidence — Google ZA autocomplete

Google's public suggest endpoint was queried with **193 seed calls** (`hl=en`, `gl=za`), covering SASSA, SRD, payment dates, December/January, missing payment, banking, appeals, status meanings, each grant type, and the gap themes. Result: **1,467 unique South African query suggestions**.

This is **query-string evidence**, not volume. It proves people type the phrase in South Africa; it does not say how many.

### 2.3 Our page inventory

The current production build (`.next/server/app`) was walked and every rendered HTML page parsed for URL, title, meta description, H1, H2s, robots noindex and word count. **259 pages total, 201 indexable, 58 noindex.**

### 2.4 The taxonomy (why not fuzzy matching)

An earlier automated attempt used token-overlap similarity. It mapped *"SRD banking details"* to `/banking/update-phone-number` — a wrong and potentially harmful answer. That method was discarded.

Instead, **73 curated intent themes** were defined. Each theme has:

- an explicit regex over the competitor keyword + URL slug,
- a hand-verified target URL that exists in our build, or an explicit "missing",
- a status: `covers` / `thin` / `missing`,
- a rationale note where a new page is proposed.

Themes are ordered specific-before-generic (e.g. "banking details pending" before "banking details"; "approved but no payment date" before "approved"). Every assignment was spot-checked against known pages (see `keyword-gap.csv`).

### 2.5 What was classified

`keyword-gap.csv` uses content-based classes:

| Class | Meaning |
|---|---|
| `content_gap_new_page` | Relevant intent; no adequate page exists |
| `page_exists_improve` | A page exists but is partial/adjacent/thin |
| `page_exists_defend` | A strong on-intent page exists |
| `irrelevant` | Brand, legal, jobs/bursaries, medical-aid/old-age-homes |
| `monitor_no_action` | Speculative policy (Basic Income Grant) |
| `review_needed` | Unclassified (0 rows after fixes) |

The brief's GSC-dependent classes — *competitor-only, competitor-ahead, our striking distance, our page-one opportunity, declining* — are **not determinable**. Every row carries `gsc_class = not_determinable_no_gsc_data`.

---

## 3. Limitations — read before using any number

| Limitation | Exact reason | Consequence |
|---|---|---|
| **No Search Console integration** | `~/.config/opencode/opencode.json` contains only `$schema` and `shell`. `list_mcp_resources` returns zero servers/resources. No SASSA GSC export exists on disk (the Desktop `Text Files\Queries.csv`/`Pages.csv` are for `totalcalculation.com`). | `our-gsc-keywords.csv` contains one explicit `BLOCKED` row. No query/page performance is reported. We cannot identify newly appearing, declining, improving or striking-distance queries. |
| **No keyword data provider** | No DataForSEO, Semrush, Ahrefs or SE Ranking account/MCP is connected. | Ranking position, search volume, keyword difficulty and estimated traffic are **empty** in every CSV. |
| **OpenSEO free finder blocked** | The public Competitor Keyword Finder loads a Cloudflare Turnstile widget. The token never issues and the submit button stays disabled (`Verifying…`, `disabled: true`, token length 0). We did not attempt to defeat a bot check. | The documented free cap is **"up to 20 keywords without signup"**, DataForSEO-sourced, and its own FAQ calls the output *"a sample of known rankings, not a complete list"*. Even if it had worked, it would not be a complete export. |
| **On-page ≠ ranking** | We can prove a competitor published a page with a given title/H1. We cannot prove it ranks, or where. | "Competitor covers this" ≠ "competitor ranks for this". All evidence is labelled `on-page title/H1 from a verified fetch - NOT a ranking position`. |
| **Autocomplete ≠ volume** | Autocomplete returns query strings, not frequencies. | Demand is reported as "query-variant breadth", never as searches/month. |
| **Six domains, not five** | The brief lists `srd-check.com` and `srdstatustool.co.za` in addition to the five numbered competitors. | All six are analysed; per-competitor summaries cover all six. |
| **Static crawl** | A single fetch on 26 Nov 2026. Competitors may add/remove pages. | Re-crawl before any major content decision. |

**The honest one-line summary:** this is a **content-coverage gap analysis**, not a ranking-gap analysis. It can tell you which intents you have no page for. It cannot tell you which keywords you rank for, or which competitor outranks you.

---

## 4. Data inventory and integrity

| Dataset | Count | File |
|---|---|---|
| Competitor pages fetched | 404 | `competitor-crawl.json` |
| Usable competitor keyword records | 398 | `competitor-keywords.csv` |
| Unique ZA autocomplete suggestions | 1,467 | `autocomplete-za.json` |
| Our pages (total / indexable) | 259 / 201 | `our-pages.json` |
| Intent themes | 73 | `keyword-clusters.csv` |
| Gap rows | 398 | `keyword-gap.csv` |
| GSC rows | 0 (1 BLOCKED row) | `our-gsc-keywords.csv` |

**Gap-class distribution:** 44 `content_gap_new_page`, 27 `page_exists_improve`, 269 `page_exists_defend`, 57 `irrelevant`, 1 `monitor_no_action`.

**Competitor page counts:** checkgrantstatus 64, sassasrdstatuscheckdates 69, sassa-status.web.za 63, sassagrants 29 fetched / 24 usable, srd-check 105, srdstatustool 74 fetched / 73 usable.

**Encoding check:** all CSVs and JSON are UTF-8 with no mojibake (`Ã`, `Â`, `â€`, `Γ` all absent). The earlier console mojibake was a PowerShell display artefact, not file corruption.

---

## 5. The competitive landscape (topic coverage, not traffic)

| Domain | Usable pages | Relevant | Themes | Shared themes | Unique themes | Median words | Pages ≥2,500w |
|---|---:|---:|---:|---:|---:|---:|---:|
| **srd-check.com** | 105 | 93 | **49** | 39 | **10** | **3,015** | **90** |
| **checkgrantstatus.co.za** | 64 | 57 | 33 | 29 | 4 | **2,996** | **55** |
| srdstatustool.co.za | 73 | 61 | 33 | 32 | 1 | 2,430 | 27 |
| sassa-status.web.za | 63 | 61 | 32 | 29 | 3 | 1,747 | 7 |
| sassasrdstatuscheckdates.co.za | 69 | 56 | 29 | 28 | 1 | 1,471 | 11 |
| sassagrants.co.za | 24 | 18 | 14 | 12 | 2 | 1,618 | 2 |
| **SASSA Help Hub (us)** | **201 indexable** | — | — | — | — | **746** | — |

Read this table as **breadth and depth of published coverage**, not as traffic. A competitor with 49 themes has 49 doors into Google; we cannot see which doors actually open.

### 5.1 What each competitor is actually good at

- **srd-check.com** — the broadest. Owns the December→January 34-day gap, a 5-page procurator cluster, death-of-beneficiary, hospital, living-abroad, payment-reversed, suspended/reinstated, child-grant-stop, EPWP and asylum topics. 90 of 105 pages are 2,500+ words.
- **checkgrantstatus.co.za** — the deepest per page. A "fix every status and every account problem" library: cancel, balance, batches, number-linked, pending, declined reasons, banking by bank, Moya, appeals, phone-number edge cases. Median 2,996 words.
- **sassasrdstatuscheckdates.co.za** — the news/seasonality player. Strong November/December dates, appeals cluster, account-management cluster, status-meanings hub, and a large news section. Median only 1,471 words, so breadth without depth.
- **sassa-status.web.za** — the practical/payment-method player. Strong on cards, withdrawals, loans, eligibility, banking forms, Moya, GovChat, and old-school procedural answers. Owns three themes nobody else covers (GovChat, medical aid/old-age homes, BIG).
- **srdstatustool.co.za** — the calculator player. 12+ calculators (SRD eligibility, old age, child support, disability, means test, payment-date estimator, back pay, foster, care dependency) plus a solid guides library. One unique theme: calculators.
- **sassagrants.co.za** — the smallest and weakest. 24 usable pages, mostly grant-type guides, plus jobs/bursaries. It is not a serious threat on the post-payment cohort.

Detailed per-domain summaries are in `competitor-summaries.md`.

---

## 6. The gap

### 6.1 The exact-phrase finding (important for method)

Grouping the 398 competitor pages by exact normalized keyword yields only **six phrases shared by two or more domains** — and all six are legal/utility pages:

| Exact phrase | Domains |
|---|---|
| Privacy Policy | 3 |
| Disclaimer | 3 |
| Blog | 2 |
| Editorial Policy | 2 |
| Contact Us | 2 |
| Terms and Conditions | 2 |

**Implication:** competitors do not compete on identical phrases. They compete on the same *intent* with different wording ("SASSA SRD Banking Details: How to Update to Capitec" vs "How to Change SASSA SRD Banking Details" vs "How to Change, Update, or Submit Your SASSA Banking Details"). A keyword-gap tool that requires exact-phrase overlap would report almost no gap. That is why this report uses intent themes.

### 6.2 Multi-competitor themes we do not fully cover (13)

| # | Theme | Domains | Our status | Target / proposal |
|---|---|---|---:|---|
| 1 | Change / update banking details | **5** | missing | NEW `/banking/change-banking-details` |
| 2 | SRD monthly reconfirmation | 4 | thin | NEW `/guides/srd-monthly-reconfirmation` |
| 3 | Cancel an SRD application | 3 | missing | NEW `/guides/cancel-srd-application` |
| 4 | Back pay / arrears | 3 | missing | NEW `/guides/sassa-back-pay` |
| 5 | Food parcel / social relief of distress | 3 | thin | NEW `/guides/sassa-food-parcel` |
| 6 | Death of a beneficiary | 3 | missing | NEW `/guides/report-death-of-sassa-beneficiary` |
| 7 | SRD after March 2027 | 3 | missing | NEW `/guides/srd-grant-after-march-2027` |
| 8 | Loans / grant advances | 2 | missing | NEW `/guides/sassa-loans-and-grant-advances` |
| 9 | Full 2027 payment calendar | 2 | thin | NEW `/dates/2027` |
| 10 | Lost reference number | 2 | thin | NEW `/guides/find-sassa-reference-number` |
| 11 | Payment batches / paydays | 2 | thin | NEW `/guides/sassa-payment-batches` |
| 12 | Change phone number without OTP | 2 | thin | IMPROVE `/banking/update-phone-number` |
| 13 | Child Support Grant top-up for orphans | 2 | thin | IMPROVE `/grants/child-support-grant` |

Plus single-competitor, high-value gaps: 34-day payment gap, procurator (5-page cluster), number-linked, grant-while-in-hospital, grant-while-abroad, payment-reversed, appeal-rejected, status-not-updating, complaint, calculators.

### 6.3 Where we are genuinely strong

We are not behind everywhere. Our status cluster is excellent:

- `/status-check` (4,209 words) + `/status` hub + **20 `/status/*` pages** + `/tools/status-explorer`.
- Full `/decline-reason/*` cluster (12 pages).
- 7-page appeals cluster.
- 7 grant guides (999–3,168 words).
- Banking/payment-method cluster (10 pages).
- Life-certification, scam, deductions, Postbank black-card and office-locator clusters.

The gap is not "we have nothing". It is **specific high-intent intents where a competitor has a dedicated page and we have only an adjacent one** — especially banking changes, cancelling, reconfirmation, back pay, batches and the December gap.

---

## 7. Answers to the seven required questions

### Q1. Which competitor owns the most valuable keywords?

**`srd-check.com` — by breadth and depth of coverage.** It has 105 usable pages, 49 intent themes, 90 pages over 2,500 words, and 10 themes no other competitor covers. It is the only competitor with a dedicated 34-day-gap page, a 5-page procurator cluster, and pages for death, hospital, living abroad, payment reversal and suspension.

**`checkgrantstatus.co.za` is the strongest per page** (median 2,996 words, 55 deep pages) and is the more direct threat on "how do I fix X" queries.

**Caveat:** "most valuable" here means **most coverage of relevant intents**, not most traffic. Without a keyword provider we cannot see which competitor actually earns the clicks. The one hard traffic fact we have is our own: `/status-check` = 72% of our clicks.

### Q2. Which keywords do at least two competitors rank for that we lack GSC evidence for?

**Strict answer:** we lack GSC evidence for *every* keyword, because no query-level GSC data exists in this environment. The question can only be answered as **"which multi-competitor intents have no adequate page of ours"**.

That set is the **13 themes in §6.2**. The strongest are:

- change/update banking details (5 competitors),
- SRD monthly reconfirmation (4),
- cancel an SRD application (3),
- back pay (3),
- food parcels (3),
- death of a beneficiary (3),
- SRD after March 2027 (3).

The exact-phrase multi-competitor set is only legal pages, so it is not a useful target list.

### Q3. Which 30 keywords offer the strongest realistic opportunities?

The full ranked table is in `priority-opportunities.md`. The top 12, in order:

1. grant not paid / late / missing → improve `/guides/missing-grant-payment-guide`
2. approved but no payment date → improve `/status/approved`
3. change/update banking details → **new** `/banking/change-banking-details`
4. banking details pending → improve `/guides/bank-details-pending-fix` + `/status/bank-details-pending`
5. pending status → improve `/status/pending`
6. December 2026 payment dates → defend `/dates/december-2026`
7. January 2027 payment dates → defend `/dates/january-2027`
8. 34-day December→January gap → **new** `/guides/sassa-34-day-payment-gap`
9. payment batches / paydays → **new** `/guides/sassa-payment-batches`
10. cancel an SRD application → **new** `/guides/cancel-srd-application`
11. SRD monthly reconfirmation → **new** `/guides/srd-monthly-reconfirmation`
12. status check → defend `/status-check` (do not rewrite)

These are ranked for **this cohort first**, then structural value. None relies on a volume claim; each is backed by competitor coverage and/or real autocomplete strings.

### Q4. Which existing pages should be improved first?

1. `/guides/missing-grant-payment-guide` — add approved-but-unpaid, payment-date-passed, reversed-payment and December branches.
2. `/status/approved` — the cohort's landing page; add no-pay-date and December/January timing.
3. `/guides/bank-details-pending-fix` + `/status/bank-details-pending` — consolidate into one strong answer.
4. `/status/pending` — realistic 30/60-day timelines and escalation.
5. `/banking/update-phone-number` — "without OTP" and lost-SIM paths.
6. `/status/identity-verification` + `/guides/biometric-fix-guide` — hub + fix, cross-linked.
7. `/appeals/how-to-appeal` — route to child pages instead of repeating.
8. `/status/declined` — decision tree into the 12 decline-reason pages.
9. `/grants/child-support-grant` — not-approved, not-paid, when-it-stops, top-up.
10. `/guides/apply-sassa-grants` — per-grant chooser.
11. `/guides/srd-reapplication` — split out reconfirmation once the new page exists.
12. `/payment-calendar` — add a December→January gap callout.

### Q5. Which genuinely new pages are justified?

**Tier 1 (build now):**

- `/banking/change-banking-details` — 5 competitors, 74 autocomplete variants, no existing page.
- `/guides/cancel-srd-application` — 3 competitors, 13 variants.
- `/guides/sassa-34-day-payment-gap` — the cohort's exact question; 1 competitor, huge December/January demand.
- `/guides/sassa-payment-batches` — explains the 23/25 November paydays.

**Tier 2 (build next):**

- `/guides/srd-monthly-reconfirmation` (4 competitors)
- `/guides/sassa-back-pay` (3)
- `/guides/report-death-of-sassa-beneficiary` (3)
- `/guides/srd-grant-after-march-2027` (3)
- `/guides/sassa-loans-and-grant-advances` (2 — protective angle only)
- `/guides/sassa-procurator` (1, 5-page cluster)
- `/guides/sassa-number-linked-another-applicant` (1)

**Tier 3 (after measurement):** reference-number recovery, `/dates/2027`, food parcel, OTP, hospital, living abroad, complaint, payment-date estimator.

**Do not build:** Basic Income Grant (speculative), jobs/bursaries (out of scope), medical aid/old-age homes (adjacent), a second status-check page (cannibalisation), a live "system down" page (unverifiable, high maintenance).

### Q6. Which keywords are worth defending because we already rank?

**Confirmed by GSC aggregate (the only ranking evidence available):**

- **`/status-check`** — 94,043 clicks (72%) and 6.33M impressions (71%) over 20 Aug–19 Nov 2026. It ranks, it earns, and it must not be rewritten. Defend the title, description and body; add internal links into it only.
- **The date-query cluster** — roughly 545k impressions at 0.24% CTR (from the existing takeover report). This is a confirmed impression cluster with a CTR problem, not a ranking absence. Defend the pages and improve the snippet/CTR.

**Content-strength defences (ranking unverified):** `/payment-calendar`, `/dates/december-2026`, `/dates/january-2027`, `/appeals/*`, `/grants/*`, `/guides/postbank-black-card-guide`, `/scam-alert`, `/guides/sassa-online-security`, `/tools/scam-message-checker`, the `/status/*` and `/decline-reason/*` clusters.

We cannot name a single other keyword as "we rank for this" until the GSC query export is supplied. Saying otherwise would be fabrication.

### Q7. What are the biggest threats to the January 2027 top-six goal?

1. **`srd-check.com`'s breadth.** With 49 themes and 90 deep pages, it can publish a credible page on any new query before we can. It already owns the 34-day gap and the procurator cluster.
2. **`checkgrantstatus.co.za`'s depth.** Median 2,996 words vs our 746. On "how to fix X" queries, it simply has more to rank.
3. **Our thinness per intent.** 269 competitor pages map to intents where we have a page, but many of our pages are 550–950 words against their 2,000–3,000. Coverage exists; depth often does not.
4. **Thirteen multi-competitor themes with no adequate page** — especially banking changes (5 competitors) and cancel (3).
5. **The unexplained GSC collapse.** Weekly clicks fell 31,010 (6–12 Nov) → 3,073 (13–19 Nov) at a flat position (7–10), coinciding with Google's November 2026 core update. If this is a re-evaluation of thin content, adding more thin pages will make it worse, not better.
6. **No query-level GSC data.** We cannot see which keywords we are 5–20 for, which are declining, or which competitor is actually ahead. We are defending blind.
7. **Seasonal timing.** December/January is the highest-intent window of the year (170 December autocomplete variants). If the 34-day-gap, December and January pages are not ready now, competitors capture the cohort.
8. **Cannibalisation risk.** New pages must not duplicate `/status/cancelled` (cancel), the `/banking/*` pages (banking change), or `/guides/srd-reapplication` (reconfirmation). Each new page needs a clear internal-link boundary.

---

## 8. What to do next (in order)

1. **Build the four Tier-1 pages** with original, source-checked content. Each must say what is confirmed vs projected; December SRD stays "not announced" until SASSA confirms.
2. **Improve the six cohort pages** (Q4 items 1–6) before writing anything new about December.
3. **Add internal links** from `/status-check`, `/payment-calendar`, `/status/approved` and `/guides/missing-grant-payment-guide` into the new pages — do not touch `/status-check` copy.
4. **Export GSC** (Queries.csv + Pages.csv, last 28 days, previous 28 days, 3 months) and re-run the gap with real positions. That converts this from a content plan into a ranking-recovery plan.
5. **Re-crawl competitors** after the January update cycle; srd-check.com and checkgrantstatus.co.za publish frequently.
6. **Measure honestly**: do not claim a ranking gain until GSC shows it. The 19 Nov CTR of 3.02% was the best in the window; use CTR and impressions, not vibes.

---

## 9. File index

| File | Purpose |
|---|---|
| `competitor-keywords.csv` | 398 competitor keyword records with theme, intent, word count and explicit empty ranking/volume columns |
| `our-gsc-keywords.csv` | GSC schema with one explicit `BLOCKED` row — no fabricated data |
| `keyword-gap.csv` | 398 rows: competitor page → theme → our target URL → content-gap class → GSC status |
| `keyword-clusters.csv` | 73 intent clusters with competitor coverage, autocomplete evidence, priority score and tier |
| `priority-opportunities.md` | The ranked top 30, the cohort plan, new-page tiers and pages to defend |
| `competitor-research-report.md` | This report: method, limitations, findings, seven answers |
| `competitor-summaries.md` | A separate evidence summary for each of the six competitors |
| `competitor-crawl.json` | Raw crawl: titles, H1s, H2s, word counts, HTTP status |
| `autocomplete-za.json` | 1,467 ZA autocomplete suggestions with seed provenance |
| `our-pages.json` | Our 259 pages with titles, H1s, H2s, word counts, noindex flag |

---

## 10. Closing honesty statement

This report can tell you, with evidence, **which intents competitors have covered and we have not**. It cannot tell you, with evidence, **which keywords anyone ranks for** — because the two data sources that would prove it (query-level Search Console and a keyword provider) are not connected in this environment, and the one free third-party tool is behind a bot check that we will not circumvent.

Every empty column is a deliberate refusal to invent a number. Every "competitor covers this" is a verified fetch, not a ranking claim. Every "we should defend this" that is not `/status-check` or the date cluster is a content-strength judgement, clearly labelled.

The four Tier-1 pages are justified on coverage evidence alone. Start there. Supply the GSC export and the next iteration can rank the work by real opportunity instead of by coverage.

---

## Addendum — Live GSC Export & OpenSEO Browser Verification (2026-11-26)

### 1. OpenSEO Browser Check
- Inspected https://openseo.so/tools and https://openseo.so/competitor-keyword-finder via browser automation.
- **Result:** BLOCKED / BOT_CHECK_HIT — competitor-keyword-finder is gated by a Cloudflare Turnstile challenge that kept the submit button disabled (Verifying…). We did not bypass it.
- **Observed tool limits:** Free tier returns at most **20 organic keywords** per lookup, has **no South Africa** option in its 94-country dropdown, and only accepts a single competitor domain (two-domain comparison is on /competitor-analysis).

### 2. Google Search Console Export (our-gsc-keywords.csv)
- **Source:** sassahelphub.co.za-Performance-on-Search-2026-11-26.zip (**Last 3 months** ending 2026-11-26; no separate 28-day vs previous-28-day files were included in the export).
- **Totals:** **1,000 top queries** (**109,131 clicks**, **7,607,767 impressions**) and **136 pages**.
- **Position & CTR breakdown:**
  - **974 queries** in striking distance (positions 5–20)
  - **843 queries** on page 1 (positions 1–10)
  - **51 queries** with $\ge,000 impressions and $<2\%$ CTR
- **Cluster cross-reference (73 intent clusters):**
  - **14 clusters** have matching GSC queries, led by status_check (347 queries, 92,776 clicks, 6,247,157 impressions, avg pos 8.96), payment_dates (118 queries, 7,604 clicks, 615,545 impressions, avg pos 8.45), ppeal (60 queries, 3,930 clicks, 183,230 impressions, avg pos 8.77), december_dates (7 queries, 196 clicks, 82,512 impressions, avg pos 7.24), and anking_change (only 6 queries, 34 clicks, 1,267 impressions, avg pos 9.72).
  - **59 clusters** have **no matching GSC evidence** in the top 1,000 queries, including key post-23/25-November SRD cohort topics: pproved_no_payment, missing_payment, status_pending, cancel, econfirmation, ack_pay, and ekyc_biometric.

---

## Final Executive Addendum — Third-Party Keyword Data, Live SERPs & 59-Cluster Audit (2026-11-26)

### 1. Third-Party Keyword Sources & Extraction Limitations
- **SpyFu South Africa (www-za.spyfu.com) — ACCESSIBLE:** Returned **25 verified keyword records** (5 unblurred rows per domain) plus domain-level totals for all 5 requested competitors (spyfu-za-competitor-keywords.csv). Rows 6+ and Top Pages are paywalled.
  - sassa-status.web.za: 2,470 keywords | 148k vol | 2.11k est. monthly clicks (ranks #6 sassa status, #7 srd sassa status check, #13 sassa status check).
  - sassagrants.co.za: 3,613 keywords | 228k vol | 1.59k est. monthly clicks.
  - srd.co.za: 3,092 keywords | 93.1k vol | 1.41k est. monthly clicks (ranks #7 sassa srd status check, #9 srd status check).
  - llsassa.com: 1,424 keywords | 77.1k vol | 681 est. monthly clicks.
  - sassasrdstatuscheckdates.co.za: 3,796 keywords | 34.4k vol | 209 est. monthly clicks.
- **OpenSEO (openseo.so/competitor-keyword-finder):** Blocked by Cloudflare Turnstile; 20-row limit; no South Africa option.
- **Ahrefs Free Traffic Checker (hrefs.com/traffic-checker):** Blocked by Cloudflare Turnstile; no country selector.
- **Semrush Domain Overview (semrush.com/analytics/overview/):** Supports South Africa (db=za), but blocked by mandatory login + reCAPTCHA (0 unauthenticated rows).

### 2. Live South African SERP Evidence (search_web, 2026-11-26)
- **srd status check:** Live SERP features sassa.gov.za, sassa-status.web.za, srdstatustool.co.za, and mysassa.co.za. Our /status-check averages **position 9.47** (6.24M impressions, **1.47% CTR**) — we are on page 1 but losing clicks to exact-match/tool-first snippets.
- **sassa december 2026 payment dates:** Live SERP features inboundsa.com, srdstatustool.co.za, and orangefarmnews.co.za. Our /dates/december-2026 / /payment-calendar ranks around **position 10.6** with **0.12% CTR** (43,516 impressions) because /payment-calendar and /dates/december-2026 split intent and lack immediate above-the-fold December 2–4 dates + SRD late-December note.
- **sassa approved no payment date / missing payment:** Live SERP features srd.co.za, srdstatustool.co.za, mysassa.co.za, and isassastatus.co.za with step-by-step batch/banking-verification checklists.

### 3. Audit of 59 Unmatched Clusters (Improve Existing vs. New Page)
- **Improve Existing Pages (Top 10):**
  1. /status-check (6.24M impr, 1.47% CTR)
  2. /payment-calendar (923k impr, 0.64% CTR)
  3. /dates/december-2026 (0.12% CTR on Dec 2026 queries)
  4. /guides/missing-grant-payment-guide
  5. /status/bank-details-pending & /guides/bank-details-pending-fix
  6. /banking/ekyc-biometric & /guides/biometric-fix-guide
  7. /status/cancelled
  8. /appeals/itsaa (125k impr, pos 7.04)
  9. /guides/apply-sassa-grants (133k impr, pos 8.05)
  10. /guides/guide-reinstate-grant
- **Genuinely New Pages Justified (Only Where No Dedicated Page Exists):**
  1. /banking/change-banking-details (5/6 competitors have this; we have 0 dedicated pages)
  2. /guides/srd-monthly-reconfirmation (econfirm has 0 pages in our-pages.json)
  3. /guides/sassa-back-pay-guide (ack-pay has 0 dedicated pages)
