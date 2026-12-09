# Post-push plan: what to expect, and how we go after the competitors

**Prepared:** 9 December 2026
**Status:** advisory plan. Code changes referenced here are already committed except the
`/status-check` test, which is held to 15 December.

---

## 1. What actually happens after you push

Pushing makes the files live. It does **not** make Google re-rank you. The sequence is:

1. **Deploy** — new HTML/JSON/sitemap on the server (minutes).
2. **Recrawl** — Google fetches changed URLs. The `/updates` hub and sitemap are crawled in
   days; deep pages can take 1–3 weeks. You can nudge this with Search Console → URL
   Inspection → Request Indexing for the 3–5 pages that matter most, not all 187.
3. **Reindex** — Google re-evaluates. Ranking movement usually shows 1–4 weeks after a
   recrawl, and longer if a core update or spam update is rolling out.
4. **Stabilise** — the new baseline.

So the honest answer to "will I see improvement after pushing": **not immediately, and not
guaranteed.** What we shipped removes *quality and trust problems* (anonymous author, "editorial
team" fiction, unverified freshness signals, thin duplicate news posts, uncurated templated
office pages). Those are eligibility issues. Removing a penalty makes recovery *possible*; it
does not force it.

### Why "5x better than November" is the wrong target to promise

- October was ~2,150 clicks/day. November held up until **26 Nov** (~721 clicks/day, 28.6K
  impressions/day), then dropped to ~187 clicks / 9K impressions on the 26th and ~48 clicks /
  2.8K impressions/day for 1–7 Dec. Average position went 10 → 14–18.
- That is a **site-wide** demotion, not a `/status-check` bug. A core update was running.
- "5x November" is not an input I can turn. The controllable levers are: indexation,
  relevance, CTR, freshness, links, and trust. Realistic goal: **recover toward the pre-26 Nov
  trajectory first, then grow** — measured in weeks, not days.

### What to watch (weekly, Search Console)

| Signal | What it tells you | Where |
| --- | --- | --- |
| Indexed pages | Are the new/updated URLs getting in? | Pages report / URL Inspection |
| Impressions trend | Is eligibility coming back? | Performance → date |
| Average position | Is relevance improving? | Performance → average position |
| CTR on `/status-check`, `/payment-calendar` | Did our title/meta work land? | Performance → pages |
| Clicks | The bottom line | Performance → date |

Judgement rule: **impressions returning first, then position, then clicks.** If impressions
recover but CTR falls, the title/meta is the problem. If position stalls, it's relevance/links.

---

## 2. The competitor reality (and what we should *not* copy)

Two sites rank ~#2 for "sassa status check": `srdstatustool.co.za` and
`checkgrantstatus.co.za`. Others in the field: `statuscheck.co.za` (~7.46k keywords),
`sassasrdstatuscheckdates.co.za` (~3.92k), `sassagrants.co.za` (~3.65k), and the general
`skillsportal.co.za`.

**What they likely do that ranks:** exact-match domains, a single-purpose page titled almost
exactly "SASSA status check", very simple mobile UX, and possibly a fake "checker" that just
collects a number and links to SASSA. Some use parasite SEO (publishing on high-authority
domains).

**Why we should not clone it:**
- Fake status checkers that take an ID are deceptive and a trust/legal risk. Our guardrail stands:
  **status checks happen on `srd.sassa.gov.za` only; we never collect ID or phone.**
- Parasite SEO is exactly what a spam update targets (see §3). It is borrowed authority that
  disappears when the host is penalised.
- We cannot out-exact-match an exact-match domain. We can out-**trust**, out-**explain**, and
  out-**freshness** them.

**Our real edge:** a named, accountable editor; every claim sourced; complete clusters (status →
decline reason → appeal → payment date → bank verification); and a page experience that is
faster and clearer than a doorway.

---

## 3. The December spam update — what it punishes

Treat the December spam update as hostile to: scaled/templated pages, thin content, AI-spun
articles, doorway pages, expired-domain abuse, parasite SEO, fake freshness, and keyword
stuffing. Our guardrails already align:

- No scaled templates: uncurated office city pages are `noindex`; the recent-SRD table is gated
  to December/January only.
- No fake freshness: sitemap `lastmod` now comes from evergreen data, not "today".
- Named author and honest "unofficial" framing everywhere.
- No ID/phone collection; calculators only take age/income.
- Sourced claims; "unconfirmed/projected" labels where a date is not announced.

**Implication for December:** do **not** mass-publish. One genuinely useful, sourced piece beats
ten thin ones. The competition can spam; we cannot afford to.

---

## 4. Content gaps worth owning (SASSA-first)

Ordered by how close they are to the money query "sassa status check":

1. **Status-check variants we can answer on `/status-check` / `/faq`:** "status check with ID
   number", "status check without phone number", "status check not working", "how long after
   approval is payment".
2. **Payment dates, month by month** — `/dates/[month]` + `/payment-calendar` already own this;
   keep them first to announce December SRD and January 2027 dates.
3. **Grant amounts and the April 2027 increase** — once Budget/announcement is known, a single
   authoritative "SASSA grant amounts 2027" page.
4. **Local office long-tail** — e.g. Meyerton reopening (sourced, 9 Dec). Low volume, but cheap
   and genuinely useful; only publish if we can source it.
5. **Appeal / bank-verification / biometric clusters** — already built; keep cross-linked.

**On "beyond just SASSA" (skillsportal):** don't, yet. Going broad dilutes topical authority and
is the opposite of what a spam update rewards. The only adjacent topics worth keeping are ones
that *intersect* SASSA (NSFAS/UIF causing declines — already covered). Own SASSA first.

---

## 5. Dec/Jan content calendar

| Window | Piece | Prerequisite / source |
| --- | --- | --- |
| Now–12 Dec | (Optional) Meyerton office reopening note | DSD News, 9 Dec 2026 — only if we want the local long-tail |
| **15 Dec** | `/status-check` title/meta test (R350/R370 + "ID number" bridge) | Held by the 7-day rule; single change, 7-day read |
| When SASSA announces (likely ~mid/late Dec) | December SRD dates → update `/dates/december-2026` + short post | **Shipped 9 Dec: 21–23 December**, owner-supplied SASSA announcement. Published on `/dates/december-2026`, `/payment-calendar`, the homepage and the festive-closure FAQ — deliberately **no new news post**, to avoid re-creating the thin month posts the Phase 5 prune just retired. |
| Late Dec | January 2027 permanent-grant dates are live (5–8 Jan) | Already published: `/updates/sassa-january-2027-payment-dates` |
| ~20 Jan | January SRD dates → update `/dates/january-2027` | SASSA announcement only |
| Jan | "SASSA grant amounts 2027" / April increase | Budget/DSD announcement |

Rules for every piece: one primary keyword, answer-first, link the primary source, named author,
no stuffing, no fake date.

---

## 6. The 15 December `/status-check` test (the biggest single lever)

The money page is the only real way to beat the status-check competitors, and it is deliberately
untouched until 15 Dec so we can measure cleanly.

- Change **one** thing first: `<title>` to include **R350/R370** and **"ID number"** (those two
  terms are ~24.7% and ~1.9% of our listed impressions and appear in no current title).
- Keep canonical, robots, schema, body unchanged. Record before/after title/meta/H1.
- Measure 7 days: impressions, position, CTR on the page. Then adjust the meta description if
  CTR is the weak link.
- Only after that, consider body/H1 changes.

---

## 7. What I need from you

1. **The December SRD announcement** — exact dates and a link (the head of communications'
   statement or DSD/SASSA post). I will not write a date without it.
2. **`/status-check` timing** — keep the 15 Dec hold (recommended) or ship the title test now?
3. **Scope** — confirm we stay SASSA-first rather than adding generic "beyond SASSA" content.
4. **Author profiles** — any real URLs (X/LinkedIn/etc.) for `sameAs`; none invented.
   *Status 9 Dec: `44tagstudios.co.za` returns **HTTP 402 (Payment Required)** from the domain
   itself, so the portfolio cannot be read; web search returned nothing usable. `sameAs` stays
   empty until real URLs are supplied.*
