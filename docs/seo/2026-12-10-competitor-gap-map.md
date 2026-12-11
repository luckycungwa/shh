# Competitor gap map — srdstatustool.co.za & checkgrantstatus.co.za

**Prepared:** 10 December 2026
**Method:** pulled both sitemaps (78 URLs and 74 posts + 7 pages) and compared every competitor URL
against our 187-URL sitemap and our `public/data` content.

## Their shape

| | srdstatustool.co.za | checkgrantstatus.co.za | Us |
| --- | --- | --- | --- |
| URLs in sitemap | 78 | 81 | 187 |
| Dedicated calculators | **10** | 0 | 5 |
| Guides / posts | ~28 | **74** | 42 |
| News posts | **10** (dated, topical) | 0 (news folded into posts) | 16 listed |
| Named authors with pages | 2 (`/author/...`) | 0 | 1 (`/authors`) |
| Pages per grant type | 8 | 8 | 8 |

Their advantage is not depth — it is **coverage of the question layer**: one page per micro-question
("approved but no payment date", "status check without data", "which number is linked") and
**ten calculators**. Our guides are longer, but we are missing whole questions.

## 1. They own it, we do not have a page

| Query | Their URL | Our coverage |
| --- | --- | --- |
| **R350 vs R370** | `srd-r350-to-r370` **and** `sassa-r350-vs-r370` | none — both of them target it |
| **R624 income threshold** | `srd-income-threshold-r624` **and** `sassa-srd-means-test-r624` | calculator only (`/tools/means-test-calculator`), no explainer |
| **Approved but no payment date** | `sassa-approved-no-payment-date` | none |
| **How long after approval until paid** | `how-long-approval-sassa-srd-pay` | none |
| **Which number is linked to my grant** | `sassa-number-linked` | none |
| **Cancel an SRD application** | `cancel-sassa-srd-application` | none |
| **Status not updating** | `sassa-status-not-updating` | none |
| **Death of a beneficiary** | `death-of-a-beneficiary` | none |
| **Multiple grants at once** | `can-you-get-multiple-grants` | partial (`/guides/grant-comparison-overview`) |
| **Food parcels / social relief beyond SRD** | `sassa-food-parcels` **and** `social-relief-of-distress-food-parcels` | none |
| **Permanent-grant status check** (old age / disability / child) | `sassa-status-check-old-age-disability-child-support-grant` | **none — we only cover SRD status** |
| **Child support grant top-up** | `child-support-grant-top-up` | none |
| **Declined: debtor / blacklisted** | `sassa-declined-debtor` | not among our 12 decline reasons |
| **Declined: not a South African citizen** | `sassa-declined-not-sa-citizen` | not among our 12 decline reasons |
| **SRD back-pay calculator** | `calculators/srd-back-pay` | none |
| **Payment date estimator** | `calculators/sassa-payment-date-estimator` | `/payment-calendar` (static, no interactive estimate) |

## 2. We have it but ours is weaker

All six rows were closed on 11 December by strengthening the page that already owns the
query. No new URL was added — each one already ranked for the intent, and a second page
would have split it.

| Query | Their URL | Ours | Problem | Resolution (11 Dec) |
| --- | --- | --- | --- | --- |
| SRD declined reasons (hub) | `srd-declined-reasons` | 12 × ~228 words at `/decline-reason/*` | no hub, pages are templated | **Done 10 Dec**: `/decline-reasons` hub; 7 surviving spokes now 401–509 words with 5 FAQs each |
| Change phone number without OTP | `change-sassa-phone-number-without-otp`, `change-srd-number-without-application-id` | `/guides/lost-phone-number` | they split the hard case out; we bury it | **Done**: office step now states no application reference is needed, plus 4 FAQs covering no-OTP, no-application-ID and a SIM registered to someone else |
| Payment batches explained | `sassa-payment-batches-explained` | `/guides/fourth-payment-day-guide` | different intent | **Not pursued**: that page explains how batches work internally, which we cannot source. Ours answers the reader's actual question (why my payment day differs). Writing a "batches explained" page would be speculation. |
| Status check without data | `sassa-status-check-without-data` | `/guides/moya-app-sassa` | ours is Moya-first, not "no data" | **Done**: `/guides/ussd-codes` now owns "without data" — title, a data/airtime/phone decision table, and 4 FAQs |
| Reapply vs appeal | `sassa-reapply-vs-appeal` | `/guides/srd-reapplication` + `/appeals` | no single decision page | **Done**: `/guides/srd-reapplication` repurposed as the decision page, opening with a status-to-route table |
| Permanent vs SRD payment methods | `sassa-permanent-grant-payment-methods` | `/guides/sassa-payment-methods` | ours merges both | **Done**: explicit SRD vs permanent split; cash send marked SRD-only; permanent-grant method change marked office-only |

## 3. We are already equal or better

Grant pages (8 vs 8), appeals (6 vs ~5), banking (10 vs ~6), life certification, Moya app,
scam warnings, payment dates by month, lost card/ID, USSD codes, office locator, means test
calculator, appeal deadline tool, status explorer. Our guides are 2–4× longer and we have a named
editor with author page — they have that too (two authors), so it is not a differentiator alone.

## What this means

1. **Our weakness is the question layer, not the guide layer.** We have 42 long guides and no page
   for "approved but no payment date" — which is what people actually type when they panic.
2. **Calculators win featured snippets and repeat visits.** They have 10; we have 5. The two we are
   missing that matter are the **payment-date estimator** and **back-pay**.
3. **They cover permanent grants too.** We are SRD-only. That is a whole second keyword set
   ("sassa status check old age", "disability grant status") with no page of ours competing.
4. **Their news cadence beats ours.** They published a signed news piece on 10 December citing
   SASSA head of communications **Paseka Letsatsi, 3 December**, for the 21–23 December SRD dates.
   That is the same information we have — we published it on the evergreen pages instead of a dated
   post. Defensible, but it means we have to be first on the next one.

## Build order (approved, in progress)

| # | Item | Why first |
| --- | --- | --- |
| 1 | Duplicate-intent consolidation (5–7 pairs) | removes self-competition, zero content loss |
| 2 | `/guides/srd-r350-vs-r370` | both competitors target it; adjacent to `/status-check` |
| 3 | `/guides/sassa-srd-r624-income-threshold` | both competitors target it; we only have a calculator |
| 4 | `/status-check-permanent-grants` (old age / disability / child) | whole keyword set we do not compete for |
| 5 | "Approved but no payment date" + "how long after approval" | highest-panic queries; one page can answer both |
| 6 | `/guides/which-number-is-linked-sassa` | utility query, cheap to answer, no facts to invent |
| 7 | `decline-reasons` hub (2,500+ words) | fixes the templated cluster and gives them a target |
| 8 | Payment-date estimator + back-pay calculator | featured snippets, repeat visits |
| 9 | Food parcels / multiple grants / death of beneficiary | coverage completeness, lower priority |

## Progress log

| # | Item | Status | Where |
| --- | --- | --- | --- |
| 1 | Duplicate-intent consolidation | **Done** 10 Dec | 5 pages 301'd, see `SEO_CHANGELOG.md` |
| 2 | `/guides/srd-r350-vs-r370` | **Done** 10 Dec | 1,479 words |
| 7 | `decline-reasons` hub | **Done** 10 Dec | `/decline-reasons`, 2,300 words |
| 3 | `/guides/sassa-srd-r624-income-threshold` | **Done** 10 Dec | 2,301 words |
| 4 | `/status-check-permanent-grants` | **Done** 10 Dec | 2,560 words |
| 5 | Approved but no payment date + how long after approval | **No new page — already covered** | `/status/approved` already owned both queries. Added an explicit Approved-to-Paid timeline step and two FAQs matching the query wording instead of building a second page that would split the same intent. |
| 6 | `/guides/which-number-is-linked-sassa` | **Done** 10 Dec | 1,502 words, 8 FAQs. Also removed two fabricated facts from `/guides/lost-phone-number` and `/guides/sassa-update-information` (invented "Self-Service Portal" + 3–7 working day turnarounds). |
| 8 | Payment-date estimator + back-pay calculator | **Done** 10 Dec | `/tools/payment-date-estimator` (confirmed vs estimated, never projects SRD) + `/tools/srd-back-pay-calculator` (approved months only) |
| 9 | Food parcels / multiple grants / death of beneficiary | **Done** 10 Dec | 3 guides built on SASSA's own eligibility text: `/guides/sassa-food-parcels`, `/guides/multiple-sassa-grants`, `/guides/sassa-grant-after-death`. No parcel value, no post-death repayment timeline, and no stale grant amounts published — see `SEO_CHANGELOG.md`. |
| 2 | Section 2 weak spots | **Done** 11 Dec | All six rows in section 2 closed by strengthening the existing page (see the table above). Also in that pass: 13 thin status pages expanded, 7 decline spokes given FAQs, 6 off-topic guides noindexed, 32 truncated meta descriptions widened. |

**Note on #5.** The original plan called for a new page. Reading the existing `/status/approved` first
showed it already answered "approved but no payment date" in its title, description and 7 FAQs,
including "How long after 'Approved' until I get a Pay Day?". Building `sassa-approved-no-payment-date`
as a separate URL would have recreated exactly the cannibalisation item #1 was meant to remove. The
page was strengthened instead.
