# Priority Opportunities — SASSA Help Hub vs. Six Competitors

**Research date:** 26 November 2026
**Scope:** post-23/25-November SRD cohort (missing payments, delays, approved-but-unpaid, banking problems, pending applications, December preparation)
**Companion files:** `competitor-keywords.csv`, `keyword-gap.csv`, `keyword-clusters.csv`, `our-gsc-keywords.csv`, `competitor-research-report.md`, `competitor-summaries.md`

---

## Read this first: what the numbers are, and what they are not

This project could not obtain keyword volumes, keyword difficulty, ranking positions or estimated traffic. No DataForSEO/Semrush/Ahrefs/SE Ranking account is connected, and OpenSEO's free finder is behind a Cloudflare Turnstile that never issues a token. **Those four columns are empty in every CSV on purpose. Nothing in this folder is invented.**

The evidence that *is* real:

| Evidence | What it proves | What it does not prove |
|---|---|---|
| 404 competitor pages fetched (398 keyword records after removing RSS/JSON artefacts) | The competitor wrote a page on this topic, with this title and H1, at this word count | That the page ranks, or where |
| 1,467 Google ZA autocomplete suggestions (193 calls) | People type these query strings into Google in South Africa | How often, or how much traffic they carry |
| Our 201 indexable pages from the current build | A page exists, its title and word count | That it ranks for anything |
| GSC aggregate already in `docs/SEO_TAKEOVER_REPORT_2026-11-22.md` | `/status-check` = 72% of clicks, 6.33M impressions | Per-query performance (no query-level export exists here) |

Two consequences you must hold onto:

1. **"No matching GSC evidence" is not "we do not rank."** There is no GSC query data at all in this environment. Every keyword in `keyword-gap.csv` carries `gsc_class = not_determinable_no_gsc_data`. The gap is a **content gap** (no adequate page), not a proven ranking gap.
2. **Competitor headings are topic evidence, not ranking evidence.** When this document says "five competitors cover banking changes", it means five competitors published a page aimed at that intent. It does not mean five competitors rank top-10 for it.

### How the priority score works

`priority_score = (demand × 0.4) + (competitor coverage × 0.3) + (gap size × 0.2) + (seasonality × 0.1)`, rescaled to 0–100.

- **demand** = number of distinct ZA autocomplete variants matching the theme, capped at 25 (query-variant breadth, **not** volume).
- **competitor coverage** = number of the six domains with at least one page on the theme (capped at 6).
- **gap size** = missing page 3, thin/partial page 2, strong page 1.
- **seasonality** = 1 for December/January/missing-payment/batch themes, else 0.

The score is a **triage aid**, not a traffic forecast. Where editorial judgement disagrees with the score, the tier (1/2/3) wins and the reason is written down. That is why "34-day gap" is Tier 1 despite a low raw score: it is the single most cohort-relevant page we do not have.

---

## The 30 strongest realistic opportunities

Ranked by what to do first for this cohort, then structural value. "Type" is NEW (build a page), IMPROVE (expand an existing page), or DEFEND (do not break it).

| # | Opportunity (intent cluster) | Type | Target URL | Comp. domains | Auto. variants | Why now |
|---|---|---|---|---|---|---|
| 1 | Grant not paid / late / missing | IMPROVE | `/guides/missing-grant-payment-guide` | 4 | 37 | Core of the 23/25-Nov cohort; we already have 2,221 words but competitors out-cover the edge cases |
| 2 | Approved but no payment date | IMPROVE | `/status/approved` | 4 | 31 | Exactly the "approved but unpaid" cohort; we have 1,604 words, needs December/payday specifics |
| 3 | Change / update banking details | **NEW** | `/banking/change-banking-details` | **5** | 74 | Biggest structural gap in the whole dataset; we have no change page at all |
| 4 | Banking details pending / bank verification pending | IMPROVE | `/guides/bank-details-pending-fix` + `/status/bank-details-pending` | 3 | 11 | Banking-problem cohort; two thin pages that should be one strong answer |
| 5 | Pending status | IMPROVE | `/status/pending` | 4 | 29 | Pending-applications cohort; 949 words vs competitors' 2,000–3,000 |
| 6 | December 2026 payment dates | DEFEND | `/dates/december-2026` | 2 | 170 | Highest autocomplete breadth in the set; must stay confirmed/projected-correct |
| 7 | January 2027 payment dates | DEFEND | `/dates/january-2027` | 2 | 26 | December-prep cohort rolls straight into January |
| 8 | The 34-day December→January gap | **NEW** | `/guides/sassa-34-day-payment-gap` | 1 | 5 | This week's exact question: why December money is followed by a January wait |
| 9 | Payment batches / paydays / fourth day | **NEW** | `/guides/sassa-payment-batches` | 2 | 4 | Explains why 23 and 25 November were different paydays; our fourth-day guide is about reviews, not batches |
| 10 | Cancel an SRD application | **NEW** | `/guides/cancel-srd-application` | 3 | 13 | Three competitors have it; `/status/cancelled` answers a different question |
| 11 | SRD monthly reconfirmation | **NEW** | `/guides/srd-monthly-reconfirmation` | 4 | 8 | Four competitors separate reconfirmation from reapplication; we blur them |
| 12 | Status check | DEFEND | `/status-check` | 6 | 123 | 72% of our GSC clicks. Do not rewrite the title, description or body |
| 13 | Payment calendar | DEFEND | `/payment-calendar` | 6 | 172 | Self-rolling December page is live and correct; protect it |
| 14 | Change phone number | IMPROVE | `/banking/update-phone-number` | 5 | 56 | Phone/OTP problems block banking fixes; 784 words is thin for five competitors |
| 15 | Identity verification failed | IMPROVE | `/status/identity-verification` + `/guides/biometric-fix-guide` | 5 | 40 | Common decline cause; two pages need to interlink tightly |
| 16 | Appeal a declined grant | IMPROVE | `/appeals/how-to-appeal` | 5 | 51 | Declined cohort; our appeals cluster is good but fragmented across 7 URLs |
| 17 | Declined status and decline reasons | IMPROVE | `/status/declined` + `/decline-reason/*` | 5 | 54 | 12 decline-reason pages exist; the hub needs to route people correctly |
| 18 | Back pay / arrears | **NEW** | `/guides/sassa-back-pay` | 3 | 7 | "Approved but unpaid" often means arrears; no page explains calculation |
| 19 | SRD grant after March 2027 | **NEW** | `/guides/srd-grant-after-march-2027` | 3 | 5 | Directly affects January 2027 planning and user uncertainty |
| 20 | Death of a beneficiary / caregiver | **NEW** | `/guides/report-death-of-sassa-beneficiary` | 3 | 14 | Three competitors; we only have a deceased-DHA decline page |
| 21 | Child Support Grant | IMPROVE | `/grants/child-support-grant` | 5 | 35 | Strong page, but competitors answer "not approved / not paid / stops when" variants |
| 22 | How to apply for a grant | IMPROVE | `/guides/apply-sassa-grants` | 5 | 85 | High-breadth evergreen; 1,989 words but needs per-grant routing |
| 23 | Contact / WhatsApp / offices | IMPROVE | `/sassa-contact` | 5 | 20 | Contact intent is evergreen and feeds every other page |
| 24 | Loans / grant advances (protective) | **NEW** | `/guides/sassa-loans-and-grant-advances` | 2 | 13 | High commercial intent; build as a scam-warning explainer, not an advert |
| 25 | Procurator | **NEW** | `/guides/sassa-procurator` | 1 | 3 | One competitor runs a 5-page cluster; clear gap, evergreen |
| 26 | Lost reference number / application ID | **NEW** | `/guides/find-sassa-reference-number` | 2 | 19 | Blocks every other fix; application-not-found is not a recovery guide |
| 27 | Full 2027 payment calendar | **NEW** | `/dates/2027` | 2 | 28 | We have Jan/Feb/Mar 2027 pages but no hub |
| 28 | Food parcel / social relief of distress | **NEW** | `/guides/sassa-food-parcel` | 3 | 6 | Three competitors; the SRD grant page is not a food-parcel page |
| 29 | OTP not received | **NEW** | `/guides/sassa-otp-not-received` | 0 | 11 | No competitor page, but 11 autocomplete variants; blocks phone/banking changes |
| 30 | Number linked to another applicant | **NEW** | `/guides/sassa-number-linked-another-applicant` | 1 | 0* | checkgrantstatus has a 2,810-word page; a common, painful blocker |

\* Autocomplete returned no variants from our seeds for #30. Demand is inferred from competitor page depth and our own `/common-problems` coverage — weaker evidence than the rest. Keep it at #30, not higher.

---

## What this week's content should actually be

The cohort checked status during the 23 and 25 November batches. Their questions, in order, are:

1. **"I was approved — where is my money?"** → improve `/status/approved` and `/guides/missing-grant-payment-guide`; add a December payment-date section.
2. **"My banking details are wrong / pending."** → build `/banking/change-banking-details` (the #3 gap) and merge the two pending pages into one strong answer.
3. **"My status is still pending."** → improve `/status/pending` with realistic timelines and what to do after 30/60 days.
4. **"Why was 23 November different from 25 November?"** → build `/guides/sassa-payment-batches`.
5. **"What happens in December and January?"** → defend `/dates/december-2026` and `/dates/january-2027`, and build `/guides/sassa-34-day-payment-gap`.
6. **"Can I cancel and reapply?"** → build `/guides/cancel-srd-application` and `/guides/srd-monthly-reconfirmation`.

That is six pieces of work, four of them new pages. It is deliberately **not** "improve 30 pages". The brief was right: improving alone has not closed the gap where competitors own an intent we have no page for.

---

## New pages that are genuinely justified

### Tier 1 — build now (cohort + structural)

| Page | Competitor evidence | Why a new URL, not an edit |
|---|---|---|
| `/banking/change-banking-details` | 5 domains, 74 autocomplete variants | We have per-bank "receive your grant" pages and a pending-fix page. None answers "how do I change my SRD banking details". This is the clearest structural hole. |
| `/guides/cancel-srd-application` | 3 domains, 13 variants | `/status/cancelled` explains a status result. It does not explain how to cancel an application, or what happens to a reapplication afterwards. |
| `/guides/sassa-34-day-payment-gap` | 1 domain, 5 variants (plus 170 December variants) | No existing page explains the December→January spacing. It is the exact post-payday question. |
| `/guides/sassa-payment-batches` | 2 domains, 4 variants | `/guides/fourth-payment-day-guide` is about grant review, not the batch system. Different intent. |

### Tier 2 — build next (multi-competitor, evergreen)

| Page | Competitor evidence |
|---|---|
| `/guides/srd-monthly-reconfirmation` | 4 domains; reconfirmation ≠ reapplication |
| `/guides/sassa-back-pay` | 3 domains; no arrears explainer |
| `/guides/report-death-of-sassa-beneficiary` | 3 domains; only a decline-reason page exists |
| `/guides/srd-grant-after-march-2027` | 3 domains; January 2027 uncertainty |
| `/guides/sassa-loans-and-grant-advances` | 2 domains; build as scam-protection, not promotion |
| `/guides/sassa-procurator` | 1 domain with a 5-page cluster |
| `/guides/sassa-number-linked-another-applicant` | 1 domain, 2,810 words |

### Tier 3 — only after Tier 1–2 are live and measured

`/guides/find-sassa-reference-number`, `/dates/2027`, `/guides/sassa-food-parcel`, `/guides/sassa-otp-not-received`, `/guides/sassa-grant-while-in-hospital`, `/guides/sassa-grant-while-living-abroad`, `/guides/complain-about-sassa`, `/tools/payment-date-estimator`.

### Do **not** build

- **Basic Income Grant (BIG)** — speculative policy, no confirmed scheme. One competitor page is not a reason to invent a product.
- **Jobs / bursaries** — out of scope; sassagrants.co.za owns this and it does not serve a grant-seeker in distress.
- **Medical aid / old-age homes** — adjacent financial content, not a SASSA question.
- **A second status-check page** — `/status-check` is 72% of clicks. Any new status page would cannibalise it. Improve `/status/*` children instead.
- **A live "SASSA system down today" page** — high maintenance, low durability, and we cannot verify live status honestly.

---

## Existing pages to improve first

Ordered by cohort relevance, not by word count.

1. `/guides/missing-grant-payment-guide` — add approved-but-unpaid, payment-date-passed, reversed-payment and December-specific branches. Link to the troubleshooter.
2. `/status/approved` — add "approved but no pay date", "approved but payment date passed", and December/January timing. This is the page the cohort lands on.
3. `/guides/bank-details-pending-fix` + `/status/bank-details-pending` — consolidate the answer, keep both URLs, cross-link, add bank-specific steps.
4. `/status/pending` — add realistic timelines (30/60 days), what "pending for 2 months" means, and when to escalate.
5. `/banking/update-phone-number` — add the "without OTP" path and the lost-SIM path; link to `/guides/sim-replacement-south-africa`.
6. `/status/identity-verification` + `/guides/biometric-fix-guide` — make one the hub and one the fix guide; cross-link.
7. `/appeals/how-to-appeal` — route to the right child page (deadline, timeline, status, ITSAA, reconsideration) instead of repeating.
8. `/status/declined` — add a decision tree into the 12 `/decline-reason/*` pages.
9. `/grants/child-support-grant` — add "not approved", "not paid", "when it stops", "top-up for orphans".
10. `/guides/apply-sassa-grants` — add a per-grant chooser; link to each `/grants/*` page.
11. `/guides/srd-reapplication` — split the reconfirmation section out once the new page exists, and cross-link.
12. `/payment-calendar` — keep the self-rolling logic; add a "December→January gap" callout linking to the new page.

## Pages to defend (do not rewrite)

| Page | Evidence | Action |
|---|---|---|
| `/status-check` | 72% of GSC clicks, 6.33M impressions (aggregate) | Leave title, description and body alone. Add internal links *into* it only. |
| `/payment-calendar` | Self-rolling December page verified live on 26 Nov | Protect the rollover logic; do not hard-code December. |
| `/dates/december-2026`, `/dates/january-2027` | 170 + 26 autocomplete variants | Keep confirmed/projected labels correct; December SRD stays projected/TBC. |
| `/appeals/*` | 7-page cluster, strongest content asset | Improve routing, not the core copy. |
| `/grants/*` | 7 grant pages, 999–3,168 words | Defend; add missing sub-intents rather than replacing. |
| `/guides/postbank-black-card-guide` | 2,399 words, matches a live migration | Defend. |
| `/scam-alert`, `/guides/sassa-online-security`, `/tools/scam-message-checker` | 3-page anti-scam cluster | Defend; link from every new page. |

**Ranking caveat:** only `/status-check` has confirmed GSC ranking evidence in the aggregate report. Every other "defend" line is a content-strength judgement, not a confirmed position. We cannot claim any page ranks until the GSC query export is supplied.

---

## The 13 topics at least two competitors cover that we do not fully cover

This is the direct answer to "which keywords do at least two competitors rank for that we lack". Because competitors word the same intent differently, exact-phrase overlap is almost nil (only legal pages match exactly). The honest unit is the **intent theme**.

| Theme | Comp. domains | Our status | Our target / proposed page |
|---|---|---|---|
| Change / update banking details | **5** | missing | NEW `/banking/change-banking-details` |
| SRD monthly reconfirmation | 4 | thin | NEW `/guides/srd-monthly-reconfirmation` |
| Cancel an SRD application | 3 | missing | NEW `/guides/cancel-srd-application` |
| Back pay / arrears | 3 | missing | NEW `/guides/sassa-back-pay` |
| Food parcel / social relief of distress | 3 | thin | NEW `/guides/sassa-food-parcel` |
| Death of a beneficiary | 3 | missing | NEW `/guides/report-death-of-sassa-beneficiary` |
| SRD after March 2027 | 3 | missing | NEW `/guides/srd-grant-after-march-2027` |
| Loans / grant advances | 2 | missing | NEW `/guides/sassa-loans-and-grant-advances` |
| Full 2027 payment calendar | 2 | thin | NEW `/dates/2027` |
| Lost reference number | 2 | thin | NEW `/guides/find-sassa-reference-number` |
| Payment batches / paydays | 2 | thin | NEW `/guides/sassa-payment-batches` |
| Change phone number without OTP | 2 | thin | IMPROVE `/banking/update-phone-number` |
| Child Support Grant top-up for orphans | 2 | thin | IMPROVE `/grants/child-support-grant` |

---

## Evidence appendix — real autocomplete strings behind the top opportunities

These are verbatim ZA autocomplete suggestions retrieved 26 November 2026. They are query strings, not volumes.

- **Banking change (74):** `srd r370 change banking details`, `sassa banking details update`, `sassa banking details change`, `sassa banking details link tymebank`
- **Cancel (13):** `sassa cancel application`, `sassa cancel application online`, `sassa cancel application without phone number`, `sassa cancel 370`
- **Missing payment (37):** `sassa not paid`, `sassa not paid today`, `sassa grant not paid`, `sassa srd not paid`
- **Approved no payment (31):** `sassa approved but no payment date`, `sassa srd approved but no payment`, `sassa no payment date`
- **Reconfirmation (8):** `sassa reconfirmation`, `sassa srd reconfirmation process`, `sassa grant recipient reconfirmation`
- **Back pay (7):** `sassa back pay`, `sassa back pay dates`, `sassa 370 back pay`
- **Death (14):** `sassa death benefits`, `sassa death claim`, `sassa death notification`
- **Phone (56):** `sassa srd change phone number`, `srd change cellphone number online`, `srd change number`
- **Identity (40):** `sassa declined identity verification failed`, `sassa biometric verification`, `sassa biometric identity verification link`
- **Appeal (51):** `sassa appeal`, `sassa srd appeal`, `sassa appeal online`
- **Declined (54):** `sassa declined fix`, `sassa declined appeal`, `sassa declined 370`
- **December (170):** `sassa payment dates for december 2026`, `sassa december 2026 grant dates`, `sassa grant schedule december 2026`
- **January (26):** `sassa payment dates for january 2027`, `sassa january 2027 payment dates`, `sassa january 2027 srd dates`
- **2027 calendar (28):** `sassa grant payment dates 2027`, `sassa increase 2027 latest news`
- **Reference (19):** `sassa reference number check online`, `srd lost phone number and application id`
- **Food parcel (6):** `sassa food parcel application online 2026`, `sassa food parcel application form`
- **Loans (13):** `sassa grant advance`, `sassa grant advance ussd`, `sassa easy pay loan apply online`
- **Procurator (3):** `sassa procurator`, `sassa procurator form`, `appointing a sassa procurator`

Weak-demand signals (0 autocomplete variants from our seeds) are recorded honestly rather than inflated: `number linked`, `payment reversed`, `status not updating`, `calculators`, `complaint`. That is why those sit in Tier 3 or at the bottom of the 30.

---

## What would change this ranking

1. **A GSC query + page export** for last 28 days, previous 28 days and 3 months. With it, we could replace "not determinable" with real positions and find striking-distance queries (5–20) — the cheapest wins. Without it, this is a content-gap plan, not a ranking-recovery plan.
2. **A keyword data source** (DataForSEO, Semrush, Ahrefs, SE Ranking). With volumes and difficulty, the demand proxy and the score can be recalibrated. Until then, no volume claims.
3. **A rank-tracking sample** for the 30 targets. With positions, we could tell "competitor ahead" from "we are absent" — currently both look the same.

None of these are blockers to starting Tier 1. They are blockers to claiming the work has succeeded.
