import React from "react";
import type { Metadata } from "next";
import { LinkButton, Chip, Card, CardBody, Divider } from "@/components/ui/nextui";
import {
  FaQuestionCircle, FaInfoCircle, FaCheckCircle, FaExclamationTriangle,
  FaClock, FaMobileAlt, FaBan, FaArrowRight, FaHospital, FaPhone,
  FaIdCard, FaUniversity,
} from "react-icons/fa";
import NextLink from "next/link";
import JsonLd from "../../components/JsonLd";
import EditorialMeta from "../../components/EditorialMeta";
import { buildMetadata } from "../../lib/seo";
import { articleSchema, faqPageSchema, breadcrumbSchema } from "../../lib/schema";
import { getFact } from "../../lib/canonical-facts";

const lastUpdated = "2026-12-10";
const helpline = getFact("sassa_helpline");
const whatsapp = getFact("sassa_whatsapp_number");
const servicesPortal = getFact("services_portal_url");

export const metadata: Metadata = buildMetadata({
  title: "SASSA Permanent Grant Status Check",
  description:
    "How to check a SASSA old age, disability or child grant status when the SRD portal cannot help: the channels that work, what each status means.",
  path: "/status-check-permanent-grants",
});

interface GrantRow {
  name: string;
  who: string;
  amount: string;
  href: string;
}

const grants: GrantRow[] = [
  {
    name: "Older Persons Grant",
    who: `Anyone aged ${getFact("older_persons_min_age")} or older who passes the means test`,
    amount: `${getFact("old_age_pension_amount_under75")} (under 75) / ${getFact("old_age_pension_amount_over75")} (75 and over)`,
    href: "/grants/old-age-pension",
  },
  {
    name: "Disability Grant",
    who: "Adults whose disability stops them working for six months or longer",
    amount: getFact("disability_grant_amount"),
    href: "/grants/disability-grant",
  },
  {
    name: "Care Dependency Grant",
    who: "Caregivers of a child under 18 with a severe disability",
    amount: getFact("care_dependency_grant_amount"),
    href: "/grants/care-dependency-grant",
  },
  {
    name: "Foster Child Grant",
    who: "Foster parents with a court order placing a child in their care",
    amount: getFact("foster_child_grant_amount"),
    href: "/grants/foster-child-grant",
  },
  {
    name: "Child Support Grant",
    who: "Primary caregivers of children under 18 who pass the means test",
    amount: getFact("child_support_grant_amount"),
    href: "/grants/child-support-grant",
  },
  {
    name: "Grant-in-Aid",
    who: "Older Persons or Disability recipients who need full-time care",
    amount: getFact("grant_in_aid_amount"),
    href: "/grants/grant-in-aid",
  },
  {
    name: "War Veterans Grant",
    who: "Veterans of the Second World War or the Korean War",
    amount: getFact("war_veterans_grant_amount"),
    href: "/grants/war-veterans-grant",
  },
];

const channels = [
  {
    icon: FaPhone,
    title: "The helpline: 0800 60 10 11",
    body: `The only channel that answers for every grant type. It is toll-free and staffed during office hours. Have your ID number and the grant type ready before you call. Expect a queue at month-end and on the first week of the month.`,
    note: "Free from any phone, including a landline.",
  },
  {
    icon: FaUniversity,
    title: "Your nearest SASSA office",
    body: "The office that captured the application holds the file, and it is the only place that can fix a record on the spot. Take your ID and, if you are checking a child grant, the child's birth certificate. Avoid the first three working days of the month if you can — those are payment days and queues are longest.",
    note: "Find your office in our province-by-province list.",
  },
  {
    icon: FaMobileAlt,
    title: "WhatsApp: 082 601 0111",
    body: `The SASSA WhatsApp line handles review status and proof-of-life checks. It is the fastest channel when your grant was suspended for a life certificate and you are not near an office. It cannot give you an application outcome for a permanent grant.`,
    note: "Save the number first, then start the chat by typing the menu option you want.",
  },
  {
    icon: FaIdCard,
    title: "The SASSA Services Portal",
    body: `At ${servicesPortal} you can register a profile and log in to SASSA's online services. It is a separate system from the SRD portal and needs its own account — an SRD login does not work there. Note that SASSA has posted on that portal that changing your method of payment is currently unavailable online, so payment changes still need an office visit.`,
    note: "Registering needs your ID number and a working cellphone number.",
  },
];

const statuses = [
  {
    t: "Application captured / in progress",
    d: "The office has your application and it is being processed. There is no online countdown for permanent grants, so the honest answer is that you wait to be contacted and follow up at the office or on the helpline.",
  },
  {
    t: "Approved",
    d: "Approved means the decision is in your favour. It does not mean money has moved. Payment depends on a verified payment method, and the first payment can arrive in the next cycle after approval rather than immediately.",
  },
  {
    t: "Approved but nothing paid",
    d: `Usually a payment-method problem. Since the SASSA Gold Card stopped working on 31 August 2026, funds go into the beneficiary's account but can only be accessed with a Postbank Black Card. Replacement is free at Shoprite, Checkers, Usave, Pick n Pay, Boxer and Spar, and the balance carries over. Find a site with ${getFact("postbank_site_locator_ussd")}.`,
  },
  {
    t: "Suspended",
    d: "Most suspensions are a missed life certificate. The grant is not cancelled — it is paused until the verification is done. Complete it online, on WhatsApp, or at an office, and the payment resumes.",
  },
  {
    t: "Cancelled",
    d: "A cancelled grant is a decision, not a pause. If you did not ask for it, treat it as an error and query it at the office with your ID. If you did ask for it, reapplying means a new application from the start.",
  },
  {
    t: "In review",
    d: "SASSA is checking your information against other records. Reviews are routine and are not accusations. Keep the registered phone reachable — most review steps are triggered by a message to that number.",
  },
];

const faqs = [
  {
    q: "Can I check my old age or disability grant status on srd.sassa.gov.za?",
    a: "No. The SRD portal only knows about Social Relief of Distress applications. Entering your ID there for an Older Persons or Disability grant returns nothing useful, and a 'no record found' result does not mean your grant does not exist. Use the helpline, your SASSA office, or the SASSA Services Portal instead.",
  },
  {
    q: "Is there an online status checker for permanent grants?",
    a: "There is no checker equivalent to the SRD one, where you enter an ID and phone number and get a status line. The closest is the SASSA Services Portal, which requires you to register an account first. Anyone advertising a 'permanent grant status check' that asks for your ID and a fee is not SASSA.",
  },
  {
    q: "How do I check a child support or foster child grant?",
    a: "The grant is paid to the caregiver who is the payee, so the status belongs to that adult's record, not the child's. The caregiver checks with their own ID at the office or on the helpline. Take the child's birth certificate or the foster care court order if you are querying the amount or the link between the child and the grant.",
  },
  {
    q: "What does 'approved' mean if no money has arrived?",
    a: "That the decision is in your favour but payment has not completed. The usual causes are an unverified payment method, a Gold Card that was replaced by a Postbank Black Card, or a first payment that falls into the next cycle. Check the payment method first, then the office.",
  },
  {
    q: "Why was my grant suspended without warning?",
    a: "The most common reason is a missed annual life certificate. SASSA pauses the grant rather than cancelling it, and the payment resumes once verification is done. Complete it on the self-service portal, on WhatsApp, or at an office, then allow a cycle for the payment to restart.",
  },
  {
    q: "When are permanent grants paid each month?",
    a: "Older Persons grants are paid on the 2nd, Disability on the 3rd, and child grants on the 4th, moved to the next working day when those dates fall on a weekend or public holiday. SRD is paid separately in the second half of the month. Our payment calendar carries the exact dates for the current and next month.",
  },
  {
    q: "Can I appeal a declined permanent grant?",
    a: "Yes. A declined social assistance decision can be appealed to the Independent Tribunal for Social Assistance Appeals, and the 90-day window runs from the decision date. The SRD appeals portal only handles SRD months, so a permanent-grant appeal goes through the tribunal's own process — confirm the current route with your SASSA office or on 0800 60 10 11.",
  },
  {
    q: "Does moving province or changing my phone number affect my grant?",
    a: "The grant follows you, but the record has to be updated. Change your contact details and your payment method at a SASSA office — changing the method of payment is not available on the online portal. An outdated phone number is one of the most common reasons people miss a review notice and end up suspended.",
  },
  {
    q: "Can someone else check my status for me?",
    a: "Only with your ID and your consent, and even then the office will usually want to speak to you or see authorisation. Do not hand your ID number to anyone who offers to 'check' or 'unlock' a grant for a fee. SASSA does not charge for a status check.",
  },
  {
    q: "I was told my grant is 'not found' — is it cancelled?",
    a: "Not necessarily. 'Not found' usually means you were checking in the wrong system, or the ID and phone number did not match a record. Check with the office, which holds the actual file, before you assume the grant has ended.",
  },
];

export default function PermanentGrantStatusPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <JsonLd
        data={articleSchema(
          "SASSA Permanent Grant Status Check",
          "How to check a SASSA old age, disability or child grant status, which channels actually work, and what each status means.",
          "/status-check-permanent-grants",
          "Lucky Cungwa",
          lastUpdated
        )}
      />
      <JsonLd data={faqPageSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", slug: "/" },
          { name: "Permanent Grant Status", slug: "/status-check-permanent-grants" },
        ])}
      />

      <nav className="text-sm text-gray-500 mb-8 flex gap-2">
        <a href="/" className="hover:text-primary-gold">Home</a>
        <span>/</span>
        <span className="text-gray-900 dark:text-white font-medium">Permanent Grant Status</span>
      </nav>

      <header className="space-y-6 mb-10">
        <Chip color="primary" variant="flat" className="font-bold uppercase text-xs">Old Age · Disability · Child</Chip>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
          SASSA Permanent Grant Status Check: Old Age, Disability &amp; Child
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
          The SRD status checker does not work for a permanent grant. It only knows about Social
          Relief of Distress applications, so entering your ID there for an Older Persons, Disability
          or Child Support grant tells you nothing. This page covers the channels that do answer, what
          each status means, and the one problem that accounts for most "approved but unpaid" cases
          right now.
        </p>
        <EditorialMeta lastVerified={lastUpdated} />
      </header>

      <section className="space-y-5 mb-14">
        <h2 className="text-3xl font-black">Why the SRD portal cannot help you here</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          There are two different SASSA systems, and they do not talk to each other the way people
          assume. <strong>srd.sassa.gov.za</strong> holds Social Relief of Distress applications: the
          R370 grant, its monthly reassessment, and its appeals. <strong>services.sassa.gov.za</strong>{" "}
          is SASSA's general online services portal for social grants, and it needs its own account.
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          That is why a permanent grant checked on the SRD portal returns "no record found" or a blank
          status. Nothing is wrong with your grant. You are asking the wrong system.
        </p>
        <div className="p-6 rounded-2xl bg-primary-gold/5 border border-primary-gold/20">
          <p className="font-bold flex items-center gap-2 mb-2"><FaInfoCircle className="text-primary-gold" /> Key difference</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            The SRD grant is temporary and reassessed every month against your income. A permanent
            grant is a long-term award that stays in place until your circumstances change, a review
            finds a problem, or a life certificate is missed. They are administered differently, so
            they are checked differently.
          </p>
        </div>
      </section>

      <Divider className="my-14" />

      <section className="space-y-6">
        <h2 className="text-3xl font-black">Which grants count as permanent</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Seven grants are administered as permanent awards. The SRD grant is not one of them, even
          though it appears in the same lists.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200 dark:border-gray-700 text-left">
                <th className="py-3 pr-4 font-black">Grant</th>
                <th className="py-3 pr-4 font-black">Who it is for</th>
                <th className="py-3 font-black whitespace-nowrap">2026 amount</th>
              </tr>
            </thead>
            <tbody>
              {grants.map((g) => (
                <tr key={g.name} className="border-b border-gray-100 dark:border-gray-800 align-top">
                  <td className="py-3 pr-4">
                    <NextLink href={g.href} className="font-bold text-gray-900 dark:text-white hover:text-primary-gold">
                      {g.name}
                    </NextLink>
                  </td>
                  <td className="py-3 pr-4 text-gray-600 dark:text-gray-400">{g.who}</td>
                  <td className="py-3 whitespace-nowrap font-bold text-gray-900 dark:text-white">{g.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-500">
          The SRD grant ({getFact("srd_grant_amount")} a month) is deliberately excluded: it is
          reassessed monthly, and the current extension runs to {getFact("srd_extension_date")}.
        </p>
      </section>

      <Divider className="my-14" />

      <section className="space-y-6">
        <h2 className="text-3xl font-black">The four channels that actually answer</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          None of these is as fast as the SRD portal. That is the honest position, and it is why so
          many people end up on lookalike websites that promise an instant permanent-grant status
          check. Those sites cannot see SASSA's records — they collect your ID number.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {channels.map((c) => {
            const Icon = c.icon;
            return (
              <Card key={c.title} className="p-6 h-full border border-gray-100 dark:border-gray-800">
                <CardBody className="p-0 space-y-2">
                  <p className="font-bold flex items-center gap-2"><Icon className="text-primary-gold" /> {c.title}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{c.body}</p>
                  <p className="text-xs text-gray-500 pt-2 border-t border-gray-50 dark:border-gray-800">{c.note}</p>
                </CardBody>
              </Card>
            );
          })}
        </div>
        <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-900/10 border-l-8 border-red-500">
          <p className="font-black text-red-900 dark:text-red-400 mb-2 flex items-center gap-2"><FaBan /> What none of them will do</p>
          <p className="text-red-800 dark:text-red-300 leading-relaxed text-sm">
            None will tell you a payment date that SASSA has not set, and none will "release" a
            payment. If a site or a WhatsApp number offers to unlock your grant for a fee, it is a
            scam — the grant is either approved in SASSA's system or it is not, and no third party can
            change that.
          </p>
        </div>
      </section>

      <Divider className="my-14" />

      <section className="space-y-6">
        <h2 className="text-3xl font-black">What each status means</h2>
        <div className="space-y-4">
          {statuses.map((s) => (
            <div key={s.t} className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
              <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                <FaCheckCircle className="text-primary-gold flex-shrink-0" /> {s.t}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <Divider className="my-14" />

      <section className="space-y-5">
        <h2 className="text-3xl font-black">The "approved but unpaid" problem</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          This is the single most common permanent-grant complaint in 2026, and it usually has nothing
          to do with approval. The SASSA Gold Card was phased out: it stopped working on{" "}
          <strong>31 August 2026</strong>. Grant money still lands in the beneficiary's account every
          month, but it can only be accessed with a <strong>Postbank Black Card</strong>.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { t: "The replacement is free", d: `No fee, including after the deadline. If anyone asks for payment to issue a Black Card, walk away — it is a scam.` },
            { t: "No office visit needed", d: "Cards are issued at Shoprite, Checkers, Usave, Pick n Pay, Boxer and Spar service points, not only at SASSA offices." },
            { t: "Your balance carries over", d: "Money that was in the Gold Card balance moves across automatically. You have not lost it." },
            { t: `Find a site with ${getFact("postbank_site_locator_ussd")}`, d: "Dial the locator code to see the nearest issuing point. Bring a valid South African ID or temporary ID." },
          ].map((x) => (
            <li key={x.t} className="p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 list-none">
              <p className="font-bold text-sm flex items-center gap-2 mb-1"><FaCheckCircle className="text-green-500" /> {x.t}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{x.d}</p>
            </li>
          ))}
        </ul>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Full detail: <NextLink href="/banking/postbank" className="text-primary-gold font-bold hover:underline">SASSA Postbank and the Black Card</NextLink>.
        </p>
      </section>

      <Divider className="my-14" />

      <section className="space-y-5">
        <h2 className="text-3xl font-black">Life certificates and why grants get suspended</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Every permanent grant beneficiary has to prove they are still alive once a year. Miss it and
          the grant is suspended — not cancelled. The distinction matters: a suspended grant resumes
          once the verification is done, usually in the next payment cycle.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { t: "Online", d: "Use SASSA's self-service life certification page with your ID and the registered phone number." },
            { t: "WhatsApp", d: `Chat to ${whatsapp} and choose the proof-of-life option. Fastest route if the online page will not load.` },
            { t: "At an office", d: "Any SASSA office can do it in person. Bring your ID. This is the only route if your biometrics keep failing." },
          ].map((x) => (
            <div key={x.t} className="p-5 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
              <p className="font-bold text-sm mb-1 flex items-center gap-2"><FaClock className="text-primary-gold" /> {x.t}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Step-by-step: <NextLink href="/guides/life-certification" className="text-primary-gold font-bold hover:underline">SASSA life certification guide</NextLink>.
        </p>
      </section>

      <Divider className="my-14" />

      <section className="space-y-5">
        <h2 className="text-3xl font-black">If the money is missing, check in this order</h2>
        <ol className="space-y-4">
          {[
            { t: "Confirm the grant is still active", d: "Call the helpline or visit the office. A suspension for a life certificate or a review flag looks exactly like a payment failure from the outside." },
            { t: "Check your payment method", d: "If you collected with a Gold Card, it stopped working on 31 August 2026. A Postbank Black Card is required to access the money." },
            { t: "Check the bank account itself", d: "A closed account, a changed account number or a name mismatch on the account stops a payment silently. SASSA cannot pay into an account that does not verify." },
            { t: "Check the payment date for your grant type", d: "Older Persons on the 2nd, Disability on the 3rd, child grants on the 4th, shifted for weekends and public holidays. Paying a day late is normal; paying a week late is not." },
            { t: "Query it at the office with your ID", d: "This is the step that actually resolves it. Take the ID, and for a child grant the birth certificate or foster order. Ask for the payment history on the file, not just the status." },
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
      </section>

      <Divider className="my-14" />

      <section className="space-y-5">
        <h2 className="text-3xl font-black">If a permanent grant was declined</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          A declined permanent grant is appealed to the <strong>Independent Tribunal for Social
          Assistance Appeals</strong>, and the 90-day window runs from the decision date. That part is
          the same as the SRD rule. What differs is the route: the SRD appeals portal at
          srd.sassa.gov.za handles SRD months only, so a permanent-grant appeal is lodged through the
          tribunal's own process.
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Because the process is not self-service, confirm the current lodgement route with your SASSA
          office or on <strong>{helpline}</strong> before you post anything. Ask for the decision letter
          if you do not have it — you need the date on it.
        </p>
        <div className="p-6 rounded-2xl bg-primary-gold/5 border border-primary-gold/20">
          <p className="font-bold flex items-center gap-2 mb-2"><FaExclamationTriangle className="text-primary-gold" /> Do not miss the date</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            The 90 days run from the decision, not from when you found out about it. If the letter is
            old, work out the last day to appeal before doing anything else.
          </p>
        </div>
      </section>

      <Divider className="my-14" />

      <section className="max-w-4xl mx-auto space-y-8">
        <h2 className="text-4xl font-black text-center">Permanent grant status: questions people ask</h2>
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
        <h2 className="text-2xl font-bold mb-3 flex items-center gap-2"><FaInfoCircle className="text-primary-gold" /> Related pages</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          {[
            { t: "Check your SRD status (R370)", u: "/status-check" },
            { t: "Payment dates for every grant", u: "/payment-calendar" },
            { t: "Every SASSA status explained", u: "/status" },
            { t: "Life certification guide", u: "/guides/life-certification" },
            { t: "Postbank Black Card", u: "/banking/postbank" },
            { t: "Find your nearest SASSA office", u: "/sassa-offices" },
            { t: "SASSA appeal process", u: "/appeals/how-to-appeal" },
            { t: "All SASSA decline reasons", u: "/decline-reasons" },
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
            <h2 className="text-3xl font-black">Looking for the R370 SRD grant instead?</h2>
            <p className="text-secondary-gray max-w-xl mx-auto">
              The SRD grant is the one with a self-service status checker. If that is what you applied
              for, use the official SASSA SRD portal.
            </p>
            <LinkButton href="/status-check" color="primary" className="font-bold px-10 py-7 text-lg">
              Check SRD Status
            </LinkButton>
          </CardBody>
        </Card>
      </section>
    </div>
  );
}
