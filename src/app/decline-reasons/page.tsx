import React from "react";
import type { Metadata } from "next";
import { LinkButton, Chip, Card, CardBody, Divider } from "@/components/ui/nextui";
import {
  FaQuestionCircle, FaInfoCircle, FaCheckCircle, FaExclamationTriangle,
  FaClock, FaMobileAlt, FaBan, FaArrowRight, FaSearch, FaUserShield,
} from "react-icons/fa";
import NextLink from "next/link";
import JsonLd from "../../components/JsonLd";
import EditorialMeta from "../../components/EditorialMeta";
import { buildMetadata } from "../../lib/seo";
import { articleSchema, faqPageSchema, breadcrumbSchema } from "../../lib/schema";
import { getFact } from "../../lib/canonical-facts";

const lastUpdated = "2026-12-10";
const incomeLimit = getFact("srd_income_limit");
const ageMin = getFact("srd_age_range_min");
const ageMax = getFact("srd_age_range_max");

export const metadata: Metadata = buildMetadata({
  title: "SASSA Decline Reasons: Every SRD Code",
  description:
    "Every SASSA SRD decline reason explained: what each code means, what triggers it, how to fix the record, and how to appeal the declined month within 90 days.",
  path: "/decline-reasons",
});

type Category = "record" | "income" | "eligibility" | "application";

const CATEGORY_LABEL: Record<Category, string> = {
  record: "Record mismatch",
  income: "Income check",
  eligibility: "Eligibility rule",
  application: "Application error",
};

const CATEGORY_COLOR: Record<Category, "danger" | "warning" | "primary"> = {
  record: "danger",
  income: "warning",
  eligibility: "primary",
  application: "primary",
};

interface Code {
  label: string;
  href: string;
  category: Category;
  meaning: string;
  fix: string;
}

const codes: Code[] = [
  {
    label: "Income Source Detected",
    href: "/guides/income-source-detected-appeal",
    category: "income",
    meaning: `SASSA's checks found deposits or income for that month above the ${incomeLimit} threshold. It does not have to be a salary.`,
    fix: "Check the month's deposits, then appeal that month if the record is wrong. Keep the account you use for the grant separate.",
  },
  {
    label: "Identity Verification Failed",
    href: "/status/identity-verification",
    category: "record",
    meaning: "Your name and ID number do not match the Department of Home Affairs record closely enough for the automated check to confirm who you are.",
    fix: "Correct your names on the SRD portal to match your ID document exactly, or visit a SASSA office with the ID.",
  },
  {
    label: "UIF Registered",
    href: "/status/uif-registered",
    category: "record",
    meaning: "Your ID number appears on the Unemployment Insurance Fund database, usually because a former employer never closed your record.",
    fix: "Ask the Labour Centre or the former employer to correct the UIF record, then appeal the declined month if the record was wrong.",
  },
  {
    label: "NSFAS Registered",
    href: "/status/nsfas-registered",
    category: "record",
    meaning: "Your ID is still linked to an active NSFAS student-funding record, often years after you stopped studying.",
    fix: "Ask NSFAS to update the record to completed or inactive, then appeal any month that was declined on that basis.",
  },
  {
    label: "Bank Details Invalid",
    href: "/status/bank-details-pending",
    category: "application",
    meaning: "SASSA could not verify the bank account linked to your application, so it cannot pay you even if everything else is in order.",
    fix: "Update the banking details on the SRD portal, or switch to a cellphone-linked payment method that needs no bank account.",
  },
  {
    label: "Existing SASSA Grant",
    href: "/decline-reason/existing-sassa-grant",
    category: "eligibility",
    meaning: "Another SASSA grant is already linked to your ID number. The SRD grant is not paid on top of a permanent grant.",
    fix: "Confirm which grant you actually receive. If the record is wrong or fraudulent, correct it with SASSA before anything else.",
  },
  {
    label: "Government Payroll Registered",
    href: "/decline-reason/government-payroll",
    category: "record",
    meaning: "PERSAL, the government payroll system, still shows you as employed by a department, even if that job ended.",
    fix: "Ask the department that employed you to correct the PERSAL record, then appeal the affected month if it was wrong.",
  },
  {
    label: "Age Outside Range",
    href: "/decline-reason/age-outside-range",
    category: "eligibility",
    meaning: `The SRD grant is for people aged ${ageMin} to ${ageMax}. The record used for the check puts you outside that range.`,
    fix: "If your date of birth is wrong on the record, appeal that month and correct the Home Affairs record. If it is correct, apply for the grant that fits your age.",
  },
  {
    label: "Deceased Record on DHA",
    href: "/decline-reason/deceased-dha-record",
    category: "record",
    meaning: "Home Affairs has your ID number flagged as deceased, usually because of an administrative error or identity theft.",
    fix: "Go to a Home Affairs office with your ID and have the flag removed, then appeal any month that was declined because of it.",
  },
  {
    label: "Self-Correction Required",
    href: "/decline-reason/self-correction-required",
    category: "application",
    meaning: "SASSA needs you to fix something on your own application before it can be assessed, most often a detail or a biometric step.",
    fix: "Open the SRD portal and follow the correction prompt. If you miss the window, the month can be declined.",
  },
  {
    label: "Duplicate Application",
    href: "/decline-reason/duplicate-application",
    category: "application",
    meaning: "More than one SRD application is linked to your ID number, so the system cannot decide which one to assess.",
    fix: "Contact SASSA to keep a single application. If you never submitted the duplicate, report it as possible fraud.",
  },
  {
    label: "Income Not Proven",
    href: "/decline-reason/income-not-proven",
    category: "income",
    meaning: "The income check could not establish your position either way for that month, so the application was not approved.",
    fix: "Appeal the month if the record is wrong. There is no document upload at appeal, so also correct the underlying record.",
  },
];

const faqs = [
  {
    q: "Where do I see my exact SASSA decline reason?",
    a: "On srd.sassa.gov.za, using your ID number and the cellphone number you applied with. The status line shows 'Declined' and the reason appears with it, usually as a short phrase such as 'Income Source Detected' or 'UIF Registered'. If the portal is down, check with the zero-data channels listed above and treat the portal as the record that counts.",
  },
  {
    q: "Can I appeal a declined SRD month?",
    a: "Yes, within 90 days of the decision. Lodge it on the SASSA SRD appeals portal at srd.sassa.gov.za/appeals/appeal using your ID number, the phone number on the application and the PIN sent to that phone. Each declined month is appealed separately, so a three-month gap means three appeals.",
  },
  {
    q: "Can I upload bank statements or a letter with my appeal?",
    a: "No. The SRD appeal rules do not allow you to submit evidence that was not in front of SASSA when it decided. The tribunal reassesses the information SASSA already had. This is why correcting the underlying record matters more than collecting documents after the fact.",
  },
  {
    q: "How long does an SRD appeal take?",
    a: "The Independent Tribunal for Social Assistance Appeals must finalise an appeal within 90 days of receiving it. That is a deadline, not an average, and some appeals finish sooner. You can track the outcome on the same appeals portal.",
  },
  {
    q: "Does a decline this month affect next month?",
    a: "No. SRD eligibility is assessed fresh every month against current records. A decline in one month does not disqualify you for the next one, and it does not remove the grant permanently. If the reason was a stale record, fixing it can change the following month even before an appeal is decided.",
  },
  {
    q: "What if the decline reason is right but I still have no money?",
    a: "Then the appeal is not your route. If you genuinely received income above the threshold, or you already receive another grant, the decision is correct and an appeal will not change it. Look instead at whether your circumstances have changed for the new month.",
  },
  {
    q: "Why does SASSA keep declining me every month?",
    a: "Because the same record is being matched every month. An old UIF entry, an inactive NSFAS record, a PERSAL entry, a name mismatch or a closed bank account will keep producing the same decline until the source record is corrected. Fix the record at the department that holds it, not only on the SRD portal.",
  },
  {
    q: "Is there a list of decline reasons longer than this one?",
    a: "SASSA does not publish a numbered, fixed list of SRD decline phrases on its public website. This page documents the reasons that appear on the SRD portal and in SASSA's own status descriptions. If you see wording that is not covered here, check the status meanings hub, because some phrases are statuses rather than decline reasons.",
  },
];

export default function DeclineReasonsHubPage() {
  const byCategory = codes.reduce<Record<string, number>>((acc, c) => {
    acc[c.category] = (acc[c.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <JsonLd
        data={articleSchema(
          "SASSA Decline Reasons: Every SRD Code Explained",
          `What each SASSA SRD decline reason means, what triggers it, how to fix the record and how to appeal the declined month within 90 days.`,
          "/decline-reasons",
          "Lucky Cungwa",
          lastUpdated
        )}
      />
      <JsonLd data={faqPageSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", slug: "/" },
          { name: "Decline Reasons", slug: "/decline-reasons" },
        ])}
      />

      <nav className="text-sm text-gray-500 mb-8 flex gap-2">
        <a href="/" className="hover:text-primary-gold">Home</a>
        <span>/</span>
        <span className="text-gray-900 dark:text-white font-medium">Decline Reasons</span>
      </nav>

      <header className="space-y-6 mb-10">
        <Chip color="danger" variant="flat" className="font-bold uppercase text-xs">Declined Status</Chip>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
          SASSA Decline Reasons: Every SRD Code Explained
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
          A declined SRD application always carries a reason, and the reason decides what you can actually
          do about it. Some declines are a stale record you can have corrected. Some are an income check
          you can appeal. A few are simply the rule working as intended. This page covers all of them.
        </p>
        <EditorialMeta lastVerified={lastUpdated} />
      </header>

      <section className="space-y-5 mb-14">
        <h2 className="text-3xl font-black">Start here: which kind of decline is it?</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Before you appeal anything, work out what kind of decline you are dealing with. It changes the
          answer completely, because an appeal is only useful for some of them.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-6 bg-red-50 dark:bg-red-900/10 rounded-2xl border border-red-100 dark:border-red-800">
            <p className="font-bold text-red-700 dark:text-red-400 flex items-center gap-2"><FaUserShield /> A record is wrong about you</p>
            <p className="text-sm text-red-700/80 dark:text-red-300 mt-2">
              UIF, NSFAS, PERSAL, Home Affairs or a name mismatch. {byCategory.record} of the reasons here.
              Fix the record at the department that holds it, then appeal the affected month.
            </p>
          </div>
          <div className="p-6 bg-yellow-50 dark:bg-yellow-900/10 rounded-2xl border border-yellow-100 dark:border-yellow-800">
            <p className="font-bold text-yellow-700 dark:text-yellow-400 flex items-center gap-2"><FaSearch /> The money check says no</p>
            <p className="text-sm text-yellow-700/80 dark:text-yellow-300 mt-2">
              Income or deposits found above {incomeLimit} for that month. {byCategory.income} reasons.
              Appeal only if the record is wrong; otherwise plan the next month differently.
            </p>
          </div>
          <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
            <p className="font-bold text-gray-900 dark:text-white flex items-center gap-2"><FaBan /> The rule or your application</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Age, an existing grant, a duplicate application, invalid bank details. {byCategory.eligibility}
              {" "}eligibility and {byCategory.application} application reasons. Usually fixed by correcting
              details, not by appealing.
            </p>
          </div>
        </div>
      </section>

      <Divider className="my-14" />

      <section className="space-y-6">
        <h2 className="text-3xl font-black">How to find your exact decline reason</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          The decline reason is shown with your status, not in a separate letter. Check the portal first,
          then confirm through a zero-data channel if the site is down or you have no data.
        </p>
        <ol className="space-y-4">
          {[
            { t: "Open the official SRD portal", d: "Go to srd.sassa.gov.za. This is the only site that holds your real status — lookalike domains that ask for your ID and then show a result are a known scam." },
            { t: "Enter your ID and application phone number", d: "Use your 13-digit ID number and the cellphone number you used on the application. If that number has changed, the status will not load until it is updated." },
            { t: "Read the status line, not just the word 'Declined'", d: "The reason sits next to the status and usually names a record (UIF, NSFAS, PERSAL) or a check (income, identity). Screenshot it with the date visible." },
            { t: "Note the decision date", d: "The 90-day appeal window runs from the decision date. Each declined month has its own date, so list them month by month." },
          ].map((s, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex-shrink-0 w-9 h-9 rounded-full bg-primary-gold text-primary-black font-black flex items-center justify-center">{i + 1}</span>
              <span>
                <strong className="block text-gray-900 dark:text-white">{s.t}</strong>
                <span className="text-gray-600 dark:text-gray-400">{s.d}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
          <p className="font-bold mb-3 flex items-center gap-2"><FaMobileAlt className="text-primary-gold" /> Zero-data ways to check</p>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
            <li>Dial <strong>*120*69277#</strong> from any cellphone — free, no data or airtime.</li>
            <li>Chat to SASSA on WhatsApp at <strong>082 601 0111</strong>.</li>
            <li>Use the <strong>Moya app</strong>, which serves SASSA status without data.</li>
            <li>Call the SASSA helpline on <strong>0800 60 10 11</strong> if none of the above works.</li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">
            These channels only show your status. They cannot change a record or lodge an appeal.
          </p>
        </div>
      </section>

      <Divider className="my-14" />

      <section className="space-y-6">
        <h2 className="text-3xl font-black">All {codes.length} decline reasons, in plain language</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Each card explains what the phrase means, what usually triggers it and the shortest route out.
          Open the reason that matches your status for the full step-by-step page.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {codes.map((c) => (
            <NextLink key={c.label} href={c.href} className="block group">
              <Card className="p-6 h-full hover:shadow-lg transition-all border border-gray-100 dark:border-gray-800 group-hover:border-primary-gold/30">
                <CardBody className="p-0 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Chip color={CATEGORY_COLOR[c.category]} variant="flat" size="sm" className="font-bold uppercase text-[10px]">
                      {CATEGORY_LABEL[c.category]}
                    </Chip>
                    <FaArrowRight className="text-gray-300 group-hover:text-primary-gold transition-colors text-xs" />
                  </div>
                  <h3 className="text-lg font-bold group-hover:text-primary-gold transition-colors">{c.label}</h3>
                  <p className="text-sm text-gray-500">{c.meaning}</p>
                  <p className="text-xs font-bold text-primary-gold pt-2 border-t border-gray-50 dark:border-gray-800">Fix: {c.fix}</p>
                </CardBody>
              </Card>
            </NextLink>
          ))}
        </div>
      </section>

      <Divider className="my-14" />

      <section className="space-y-6">
        <h2 className="text-3xl font-black">The four reasons behind most declines</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Most declined SRD applications come down to one of four things: money found in an account, an
          identity that does not match, an old UIF record, or a student-funding record that was never
          closed. If you are not sure which applies, start with these.
        </p>
        <div className="space-y-4">
          {[
            {
              t: "1. Income or deposits above the threshold",
              href: "/guides/income-source-detected-appeal",
              d: `The check looks at total deposits into accounts linked to your ID, not just salary. A family transfer, a stokvel payout, a refund, a once-off sale or someone else using your account can all push the month over ${incomeLimit}. SASSA cannot tell a gift from a wage, so the rule is applied to the total.`,
            },
            {
              t: "2. Identity that does not match Home Affairs",
              href: "/status/identity-verification",
              d: "A missing middle name, a nickname, a surname changed by marriage or a single wrong digit in the ID number is enough to fail the match. The fix is to make the SRD record read exactly like the ID document, not to argue the point in an appeal.",
            },
            {
              t: "3. A UIF record that was never closed",
              href: "/status/uif-registered",
              d: "When a job ends, the employer is supposed to close the UIF record. Many do not. The UIF entry then keeps blocking the grant every month, even though you have not received a cent from UIF in years.",
            },
            {
              t: "4. An NSFAS record still marked active",
              href: "/status/nsfas-registered",
              d: "Former students are a common case. The NSFAS record stays open after studies end, and SASSA treats active student funding as a reason not to pay the SRD grant. NSFAS has to close the record; SASSA cannot do it for them.",
            },
          ].map((x) => (
            <div key={x.t} className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
              <h3 className="text-lg font-bold mb-2">{x.t}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">{x.d}</p>
              <NextLink href={x.href} className="inline-flex items-center gap-2 text-sm font-bold text-primary-gold mt-3 hover:underline">
                Full guide <FaArrowRight className="text-xs" />
              </NextLink>
            </div>
          ))}
        </div>
      </section>

      <Divider className="my-14" />

      <section className="space-y-6">
        <h2 className="text-3xl font-black">How to appeal a declined month</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          An appeal is a request for the Independent Tribunal for Social Assistance Appeals to look again
          at the decision SASSA made. It is free, it is done online, and it has a hard deadline.
        </p>
        <div className="p-6 rounded-2xl bg-primary-gold/5 border border-primary-gold/20 space-y-4">
          <p className="font-bold flex items-center gap-2"><FaClock className="text-primary-gold" /> The two 90-day clocks</p>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2 list-disc pl-5">
            <li><strong>You:</strong> 90 days from the decision date to lodge the appeal for that month.</li>
            <li><strong>The tribunal:</strong> must finalise the appeal within 90 days of receiving it.</li>
          </ul>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Missing your 90 days does not stop you from applying again for a new month, but it does close
            the door on the declined month.
          </p>
        </div>
        <ol className="space-y-4">
          {[
            { t: "Open the appeals portal", d: "Go to srd.sassa.gov.za/appeals/appeal. It is the same portal family as your status check, not a third-party site." },
            { t: "Identify yourself with ID and phone number", d: "Enter your 13-digit ID number and the phone number on the SRD application, then request the PIN." },
            { t: "Enter the PIN and pick the month", d: "The PIN goes to the registered phone number. Select the specific declined month and the reason that matches what your status showed." },
            { t: "Submit and keep the reference", d: "There is no document upload. Once submitted, track the outcome on the same portal. You can lodge a separate appeal for each declined month." },
          ].map((s, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex-shrink-0 w-9 h-9 rounded-full bg-primary-gold text-primary-black font-black flex items-center justify-center">{i + 1}</span>
              <span>
                <strong className="block text-gray-900 dark:text-white">{s.t}</strong>
                <span className="text-gray-600 dark:text-gray-400">{s.d}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-900/10 border-l-8 border-red-500">
          <p className="font-black text-red-900 dark:text-red-400 mb-2 flex items-center gap-2"><FaExclamationTriangle /> What an appeal cannot do</p>
          <p className="text-red-800 dark:text-red-300 leading-relaxed text-sm">
            It cannot add new evidence. Bank statements, affidavits, a clearance letter or a WhatsApp
            screenshot gathered after the decision cannot be uploaded, and the tribunal will not consider
            them. If your case depends on a document you only obtained afterwards, the appeal is the wrong
            tool — the record itself has to be corrected so that the next month is assessed correctly.
          </p>
        </div>
      </section>

      <Divider className="my-14" />

      <section className="space-y-6">
        <h2 className="text-3xl font-black">Stop the same decline repeating</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Appeals deal with the past month. These habits deal with the next one.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { t: "Keep one account for the grant", d: `Use an account that only receives the grant, and keep total deposits under ${incomeLimit} a month. Do not let family route money through it.` },
            { t: "Never share the account", d: "Someone else's transactions on your account read as your income. Lending an account number is one of the fastest ways to lose the grant." },
            { t: "Keep the registered phone active", d: "The phone number on the application receives PINs and verification links. A dead SIM stops both status checks and appeals." },
            { t: "Close records when circumstances change", d: "Leaving a job, finishing studies, moving province, changing a bank account — tell the department that holds the record, not only SASSA." },
            { t: "Check status after the 15th", d: "Declines show up during the assessment cycle. Checking mid-month leaves time to lodge an appeal inside the 90 days." },
            { t: "Fix names once, properly", d: "Make the SRD record match your ID document exactly. A corrected record fixes every future month, not just one." },
          ].map((x) => (
            <li key={x.t} className="p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
              <p className="font-bold text-sm flex items-center gap-2 mb-1"><FaCheckCircle className="text-green-500" /> {x.t}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{x.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <Divider className="my-14" />

      <section className="max-w-4xl mx-auto space-y-8">
        <h2 className="text-4xl font-black text-center">Decline reasons: questions people ask</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 p-8 rounded-2xl border border-gray-100 dark:border-gray-700">
              <h3 className="text-xl font-bold mb-3 text-primary-gold flex items-start gap-3">
                <FaQuestionCircle className="mt-1 flex-shrink-0" /> {faq.q}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
        <h2 className="text-2xl font-bold mb-3 flex items-center gap-2"><FaInfoCircle className="text-primary-gold" /> Related guides</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          {[
            { t: "Every SASSA status explained", u: "/status" },
            { t: "What 'Declined' means on its own", u: "/status/declined" },
            { t: "How the SRD appeal process works", u: "/appeals/how-to-appeal" },
            { t: "Reconsideration vs appeal", u: "/appeals/reconsideration" },
            { t: "The R624 income rule explained", u: "/guides/micro-business-srd" },
            { t: "Check your current status", u: "/status-check" },
          ].map((l) => (
            <li key={l.u}>
              <NextLink href={l.u} className="font-bold text-gray-900 dark:text-white hover:text-primary-gold transition-colors inline-flex items-center gap-2">
                <FaArrowRight className="text-primary-gold text-xs" /> {l.t}
              </NextLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="text-center mt-16">
        <Card className="bg-primary-black text-white p-12 rounded-[2rem]">
          <CardBody className="space-y-6">
            <h2 className="text-3xl font-black">Check your status and your reason first</h2>
            <p className="text-secondary-gray max-w-xl mx-auto">
              The decline reason is what decides your next move. Check it on the official SASSA SRD portal,
              then come back with the exact wording.
            </p>
            <LinkButton href="/status-check" color="primary" className="font-bold px-10 py-7 text-lg">
              Check SASSA Status
            </LinkButton>
          </CardBody>
        </Card>
      </section>
    </div>
  );
}
