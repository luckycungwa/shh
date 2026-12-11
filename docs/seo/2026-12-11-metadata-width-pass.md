# 2026-12-11 - Metadata width pass

Why this exists: `clampDescription` shortened any description over 160 characters at the
**last full stop** inside the first 160 characters, even when that full stop was at 71
characters. Pages therefore shipped snippets half the width Google can show - 75 pages
rendered under 120 characters, several at 71-95.

The clamp now tries, in order: a sentence end at 110 characters or more, a clause break
(comma, semicolon, dash) in the last 45 characters of the budget, then a whole word. It
skips commas between digits (thousands separators) and the colon in `https://`, and drops
a trailing fragment such as a bare `https` or half an amount (`R2` out of `R2,400`).

Result: 32 rendered descriptions widened to 84-158 characters (median 138), none over
160, none ending on a stopword or punctuation. The 59 pages still under 120 characters
are authored that way (office pages, short update notes), not cut by the clamp. Titles
and H1s are unchanged.

## Before / after

| URL | Before (chars) | After (chars) |
| --- | --- | --- |
| `/banking/bank-transfer` | 88: Receive your SASSA SRD or permanent grant directly into your South African bank account. | 129: Receive your SASSA SRD or permanent grant directly into your South African bank account. Learn which banks work, how to set it up |
| `/banking/ekyc-biometric` | 71: Complete your SASSA eKYC facial verification link to unlock your grant. | 134: Complete your SASSA eKYC facial verification link to unlock your grant. Learn how the biometric verification works, the 72-hour window |
| `/eligibility-check` | 151: Quick SRD R370 eligibility check for 2026, plus guidance on which other SASSA grants (Old Age Pension, Disability Grant, Child Support Grant) may apply | 84: Quick SRD R370 eligibility check for 2026, plus guidance on which other SASSA grants |
| `/grants/care-dependency-grant` | 107: Full guide to the Care Dependency Grant — R2,400/month for caregivers of children with severe disabilities. | 158: Full guide to the Care Dependency Grant — R2,400/month for caregivers of children with severe disabilities. Eligibility, medical assessment, application steps |
| `/grants/foster-child-grant` | 156: Your guide to the SASSA Foster Child Grant (R1,300/month). Court order requirements, who qualifies, required documents, payment amounts, and key differences | 135: Your guide to the SASSA Foster Child Grant (R1,300/month). Court order requirements, who qualifies, required documents, payment amounts |
| `/grants/srd-r370-grant` | 93: Comprehensive breakdown of the SASSA SRD R370 grant for 2026. The grant amount is R370/month. | 141: Comprehensive breakdown of the SASSA SRD R370 grant for 2026. The grant amount is R370/month. Who qualifies, required documents, how to apply |
| `/grants` | 155: Browse complete guides for every SASSA grant: SRD R370, Old Age Pension R2,400, Disability R2,400, Child Support R580, Foster Child R1,300, Care Dependency | 131: Browse complete guides for every SASSA grant: SRD R370, Old Age Pension R2,400, Disability R2,400, Child Support R580, Foster Child |
| `/guides/apply-child-support-grant` | 155: Step-by-step guide to applying for the SASSA Child Support Grant in 2026: eligibility rules and the income means test, the documents you need, how to apply | 141: Step-by-step guide to applying for the SASSA Child Support Grant in 2026: eligibility rules and the income means test, the documents you need |
| `/guides/fourth-payment-day-guide` | 94: If SASSA paid you on a different day than other beneficiaries, your grant may be under review. | 149: If SASSA paid you on a different day than other beneficiaries, your grant may be under review. Here is what the fourth payment day is, why it happens |
| `/guides/life-certification` | 79: SASSA requires all grant beneficiaries to complete life certification annually. | 148: SASSA requires all grant beneficiaries to complete life certification annually. Learn how to verify using the new 2026 self-service portal, WhatsApp |
| `/guides/sassa-balance-check` | 71: How to check your SASSA grant balance depends on where the money lands. | 141: How to check your SASSA grant balance depends on where the money lands. Verified USSD codes for Capitec, FNB, Standard Bank, Absa and Nedbank |
| `/guides/sassa-update-information` | 82: Received an SMS, letter, or call asking you to update your information with SASSA? | 155: Received an SMS, letter, or call asking you to update your information with SASSA? Follow this step-by-step guide to respond safely, keep your grant active |
| `/lost-sassa-card-or-id` | 156: Lost or stolen SASSA Gold Card or SA ID in 2026? How to report it, replace your card for free at Postbank, protect your grant from fraud, and get your money | 136: Lost or stolen SASSA Gold Card or SA ID in 2026? How to report it, replace your card for free at Postbank, protect your grant from fraud |
| `/province/free-state` | 100: Which SASSA grants are available in Free State? Serves a large number of social grant beneficiaries. | 136: Which SASSA grants are available in Free State? Serves a large number of social grant beneficiaries. Eligibility facts, application help |
| `/province/gauteng` | 83: Which SASSA grants are available in Gauteng? South Africa's most populous province. | 119: Which SASSA grants are available in Gauteng? South Africa's most populous province. Eligibility facts, application help |
| `/province/north-west` | 100: Which SASSA grants are available in North West? Serves a large number of social grant beneficiaries. | 136: Which SASSA grants are available in North West? Serves a large number of social grant beneficiaries. Eligibility facts, application help |
| `/province/western-cape` | 102: Which SASSA grants are available in Western Cape? Serves a large number of social grant beneficiaries. | 138: Which SASSA grants are available in Western Cape? Serves a large number of social grant beneficiaries. Eligibility facts, application help |
| `/sassa-retail-collection-points` | 97: Where to collect your SASSA grant in 2026: Shoprite, Checkers, Pick n Pay, Boxer, Usave and Spar. | 139: Where to collect your SASSA grant in 2026: Shoprite, Checkers, Pick n Pay, Boxer, Usave and Spar. How grantees collect at retail, SMS codes |
| `/status/application-not-found` | 159: A 'Not Found' or 'No Record Found' result usually means the ID and phone number you checked with do not match your application, or no active application exists | 126: A 'Not Found' or 'No Record Found' result usually means the ID and phone number you checked with do not match your application |
| `/tools` | 149: Free SASSA Help Hub tools in one place. Check what your status means, work out why a payment has not arrived, calculate your appeal deadline, and see | 140: Free SASSA Help Hub tools in one place. Check what your status means, work out why a payment has not arrived, calculate your appeal deadline |
| `/updates/update-2026-001` | 106: The South African Social Security Agency (SASSA) has published the official payment schedule for February. | 152: The South African Social Security Agency (SASSA) has published the official payment schedule for February. For millions of beneficiaries in Johannesburg |
| `/updates/update-2026-014` | 95: The 2026 National Budget confirmed continued funding for the SRD R370 grant through March 2027. | 115: The 2026 National Budget confirmed continued funding for the SRD R370 grant through March 2027. Old Age, Disability |
| `/updates/update-2026-016` | 102: Many SRD applicants are declined because stokvel payouts and e-wallet transfers are counted as income. | 152: Many SRD applicants are declined because stokvel payouts and e-wallet transfers are counted as income. SASSA's system cannot distinguish between savings |
| `/updates/update-2026-017` | 96: The Moya App, South Africa's free data messaging platform, now offers direct SASSA SRD services. | 138: The Moya App, South Africa's free data messaging platform, now offers direct SASSA SRD services. Check your status, update banking details |
| `/updates/update-2026-019` | 143: SASSA launches the 2026 online self-service portal. Beneficiaries can now complete life certification, update profiles, and check grant reviews | 118: SASSA launches the 2026 online self-service portal. Beneficiaries can now complete life certification, update profiles |
| `/updates/update-2026-020` | 102: Many SRD R370 applications were declined in June 2026. Income Source Detected remains a common reason. | 156: Many SRD R370 applications were declined in June 2026. Income Source Detected remains a common reason. Here is a guide to each decline reason and the appeal |
| `/updates/update-2026-023` | 71: 'Income Source Detected' is one of the most common SRD decline reasons. | 117: 'Income Source Detected' is one of the most common SRD decline reasons. Learn exactly what triggers it, how to appeal |
| `/updates/update-2026-027` | 159: SASSA has released the official payment dates for August 2026. Older Persons Grants on 4 August, Disability on 5 August, Children's Grants on 6 August, and SRD | 150: SASSA has released the official payment dates for August 2026. Older Persons Grants on 4 August, Disability on 5 August, Children's Grants on 6 August |
| `/updates/update-2026-029` | 95: The SRD pays R370 and the Child Support Grant pays R580 per child. But the rules are different. | 124: The SRD pays R370 and the Child Support Grant pays R580 per child. But the rules are different. Compare amounts, eligibility |
| `/updates/update-2026-034` | 107: Beneficiaries whose grants are under review will be paid on Friday, 7 August 2026 — the fourth payment day. | 157: Beneficiaries whose grants are under review will be paid on Friday, 7 August 2026 — the fourth payment day. Visit your SASSA office during August to complete |
| `/updates/update-2026-november-review` | 151: UPDATE (14 October 2026): SASSA confirmed revised November permanent-grant dates — Older Persons 30 October, Disability 2 November, Children's Grants 3 | 130: UPDATE (14 October 2026): SASSA confirmed revised November permanent-grant dates — Older Persons 30 October, Disability 2 November |
| `/updates/update-2026-payment-method-changes` | 150: On 7 October 2026 SASSA warned that frequent changes to your payment method or bank details can delay your grant and even get it returned — especially | 137: On 7 October 2026 SASSA warned that frequent changes to your payment method or bank details can delay your grant and even get it returned |

## Three guide titles changed in the same release

These are from the guide-strengthening commit (`4e482dc`), not from the clamp change,
but they land on pages in the same table:

| URL | Before title | After title |
| --- | --- | --- |
| `/guides/ussd-codes` | `SASSA USSD Codes: Check Your Grant Status | SASSA Help Hub` (42 + 17) | `SASSA USSD Codes: Check Status Without Data | SASSA Help Hub` (43 + 17) |
| `/guides/srd-reapplication` | `SRD Reapplication: When You Must Reapply | SASSA Help Hub` (40 + 17) | `Reapply or Appeal? SASSA SRD Decision Guide | SASSA Help Hub` (43 + 17) |
| `/guides/sassa-payment-methods` | `SASSA Payment Methods 2026: Fastest Options | SASSA Help Hub` (40 + 17) | `SASSA Payment Methods: SRD vs Permanent | SASSA Help Hub` (39 + 17) |
