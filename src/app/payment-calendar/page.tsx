import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { LinkButton, Chip, Card, CardBody, Divider } from "@/components/ui/nextui";
import { FaQuestionCircle, FaCheckCircle } from "react-icons/fa";
import NextLink from "next/link";
import JsonLd from "../../components/JsonLd";
import { buildMetadata } from "../../lib/seo";
import { breadcrumbSchema, faqPageSchema, paymentScheduleSchema } from "../../lib/schema";
import { SITE_CONFIG } from "../../lib/config";
import { readForecast, srdDisplay, underReviewDisplay, getDisplayedMonth, type MonthSchedule } from "../../lib/payment-schedule";

export const revalidate = 900;

const CALENDAR_OG_IMAGE = {
  url: "/images/sassa-payment-calendar-2026-2027.svg",
  width: 1200,
  height: 630,
  alt: "SASSA Help Hub payment calendar 2026–2027 for Older Persons, Disability, Children's and SRD R370 grants",
};

// The highlighted month used to be hardcoded to November, which meant this page
// silently went stale on the 1st of every month. It now follows the same rule as
// the homepage strip: the current month until its confirmed dates have passed
// (or the 20th passes), then the next month.
export async function generateMetadata(): Promise<Metadata> {
  const month = getDisplayedMonth(readForecast());
  const label = month?.label ?? "2026";
  const description = month
    ? metaDescription(month)
    : `SASSA payment calendar for 2026/2027 — Older Persons, Disability, Children's and SRD R370 grant dates in one place.`;
  return buildMetadata({
    title: `SASSA Payment Dates ${label} | Full Grant Calendar`,
    description,
    path: "/payment-calendar",
    ogImage: CALENDAR_OG_IMAGE,
  });
}

function readAll(): MonthSchedule[] {
  return readForecast();
}

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function prettyDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return `${day} ${MONTH_NAMES[month - 1]} ${year}`;
}

const SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function shortDate(iso: string): string {
  if (!iso || !iso.includes("-")) return iso;
  const [, m, d] = iso.split("-").map(Number);
  if (!m || !d) return iso;
  return `${d} ${SHORT_MONTHS[m - 1]}`;
}

// Compact list of confirmed permanent-grant dates. Used in the meta
// description and the intro paragraph so both lead with the dates people
// actually search for, without any hand-written month text that goes stale.
function confirmedDateList(month: MonthSchedule): string {
  const parts: string[] = [];
  if (month.older_persons.status === "confirmed") parts.push(`Older Persons ${shortDate(month.older_persons.date)}`);
  if (month.disability.status === "confirmed") parts.push(`Disability ${shortDate(month.disability.date)}`);
  if (month.children.status === "confirmed") parts.push(`Children's ${shortDate(month.children.date)}`);
  if (month.under_review.status === "confirmed") parts.push(`additional day ${shortDate(month.under_review.date)}`);
  return parts.join(", ");
}

// FAQ answers are generated from the forecast data so they cannot contradict the
// table above them, and only state dates the data marks as confirmed.
function metaDescription(month: MonthSchedule): string {
  const permanent = confirmedDateList(month);
  // "23–25 Nov" rather than "23 Nov–25 Nov" when the SRD window spans days.
  const srdRange = month.srd.endDate
    ? `${shortDate(month.srd.date).split(" ")[0]}–${shortDate(month.srd.endDate)}`
    : shortDate(month.srd.date);
  const srd = month.srd.status === "confirmed"
    ? ` SRD R370 ${srdRange}.`
    : " SRD R370 dates come later in the month.";
  if (permanent) return `SASSA ${month.label} payment dates: ${permanent}.${srd}`;
  return `SASSA ${month.label} grant payment dates, with SRD R370 announced later in the month. Check when each grant is paid.`;
}

function buildFaqs(month: MonthSchedule | undefined) {
  const label = month?.label ?? "this month";
  const dates = month ? confirmedDateList(month) : "";

  return [
    {
      q: `When are the SASSA ${label} payment dates?`,
      a: dates
        ? `For ${label}, SASSA's published schedule pays ${dates}. The additional/exception day is for beneficiaries whose grants are under review.`
        : `SASSA has not yet published the ${label} payment dates. Check this page again — SASSA usually confirms the next cycle late in the previous month.`,
    },
    {
      q: `Have the SRD R370 dates for ${label} been announced?`,
      a: month && month.srd.status === "confirmed"
        ? `Yes. SASSA has announced SRD R370 processing on ${month.srd.day}. These are batch-processing dates, not a guarantee that every beneficiary is paid on both days. Check your personal Pay Day on the official SRD portal (srd.sassa.gov.za).`
        : `Not yet. SRD R370 dates are announced separately, usually after the middle of the month, and the money is paid in batches in the last week. Until then, check your personal Pay Day on the official SRD portal (srd.sassa.gov.za) — it is more reliable than any general schedule.`,
    },
    {
      q: "When are the permanent SASSA grants paid?",
      a: "Permanent grants — the Older Persons, Disability, War Veterans and Children's grants — are usually paid in the first week of each month, but the exact day depends on the grant type and SASSA can revise a cycle, as it did for November 2026.",
    },
    {
      q: "Are the dates on this calendar guaranteed?",
      a: "The Older Persons, Disability and Children's grant dates through March 2027 follow SASSA's published 2026/2027 annual schedule. Additional/exception dates are shown separately. SRD dates are announced monthly, and your personal Pay Day must be checked on the official SRD portal.",
    },
    {
      q: "Why haven't I been paid even though the date has passed?",
      a: "Allow 1 to 3 business days for the payment to reflect in your bank account after your Pay Day. If it still hasn't arrived and your status is 'Approved', read our missing grant payment guide or contact the SASSA helpline on 0800 60 10 11.",
    },
  ];
}

export default function PaymentCalendarPage() {
  const months = readAll();
  const highlighted = getDisplayedMonth(months);
  const highlightedLabel = highlighted?.label ?? "2026";
  const highlightedSource = highlighted?.governance?.sourceURL;
  const highlightedSummary = highlighted ? confirmedDateList(highlighted) : "";
  const highlightedSrd = highlighted ? srdDisplay(highlighted.srd, highlighted.label) : undefined;
  const faqs = buildFaqs(highlighted);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <JsonLd data={breadcrumbSchema([
        { name: "Home", slug: "/" },
        { name: "Payment Calendar", slug: "/payment-calendar" },
      ])} />
      <JsonLd data={faqPageSchema(faqs)} />
      <JsonLd
        data={paymentScheduleSchema(
          months.flatMap((m) => {
            const rows: MonthSchedule = m;
            const srd = srdDisplay(rows.srd, rows.label);
            const underReview = underReviewDisplay(rows.under_review);
            return (["older_persons", "disability", "children", "under_review", "srd"] as const).map((k) => ({
              label: m.label,
              grant: k === "older_persons" ? "Older Persons Grant" : k === "disability" ? "Disability Grant" : k === "children" ? "Children's Grants" : k === "under_review" ? "Grants Under Review" : "SRD R370 Grant",
              date: k === "srd" ? srd.date : k === "under_review" ? underReview.date : m[k].date,
              status: k === "srd" ? srd.status : k === "under_review" ? underReview.status : m[k].status,
              sourceURL: m.governance?.sourceURL,
              pageURL: `${SITE_CONFIG.url}/dates/${m.month_key}`,
            }));
          })
        )}
      />

      <nav className="text-sm text-gray-500 mb-8 flex gap-2">
        <a href="/" className="hover:text-primary-gold">Home</a>
        <span>/</span>
        <span className="text-gray-900 dark:text-white font-medium">Payment Calendar</span>
      </nav>

      <header className="space-y-6 mb-12">
        <Chip color="primary" variant="flat" className="font-bold uppercase text-xs">Payment Calendar</Chip>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
          SASSA Payment Calendar: {highlightedLabel} Dates
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">
          Check when SASSA pays the Older Persons, Disability, Children&apos;s and SRD R370 grants.
          The confirmed {highlightedLabel} dates are {highlightedSummary ? `below (${highlightedSummary})` : "below"}, with every other month in one place.
        </p>
        <figure className="mt-8 overflow-hidden rounded-3xl border border-gray-200 dark:border-gray-700 bg-white shadow-sm">
          <Image
            src="/images/sassa-payment-calendar-2026-2027.svg"
            alt="SASSA Help Hub 2026–2027 payment calendar guide covering Older Persons, Disability, Children's and SRD R370 grants"
            width={1200}
            height={630}
            priority
            unoptimized
            className="block h-auto w-full"
          />
          <figcaption className="px-5 py-3 text-sm text-gray-600 dark:text-gray-400">
            SASSA Help Hub payment calendar — an independent guide. Always confirm your personal payment date through official SASSA channels.
          </figcaption>
        </figure>
      </header>

      {highlighted && (
        <section className="mb-12 bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Chip
              color={highlighted.older_persons.status === "confirmed" ? "success" : "warning"}
              variant="flat"
              size="sm"
              className="font-bold uppercase text-xs"
            >
              {highlighted.older_persons.status === "confirmed" ? "Confirmed" : "Awaiting confirmation"}
            </Chip>
            <span className="text-xs text-gray-500">Last verified: {highlighted.governance?.lastVerified ?? "—"}</span>
          </div>
          <h2 className="text-3xl font-black mb-3">{highlighted.label} SASSA payment dates</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6 max-w-3xl">
            {highlightedSummary
              ? `SASSA's published schedule pays ${highlightedSummary}. These are the permanent-grant dates; SRD R370 runs on a separate cycle later in the month.`
              : `SASSA has not yet published the ${highlighted.label} cycle. The dates below will update as soon as they are confirmed.`}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {[
              { grant: "Older Persons Grant", row: highlighted.older_persons },
              { grant: "Disability Grant", row: highlighted.disability },
              { grant: "Children's Grants", row: highlighted.children },
              { grant: "Additional / exception day (grants under review)", row: underReviewDisplay(highlighted.under_review) },
            ].map(({ grant, row }) => (
              <div key={grant} className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-100 dark:border-gray-700">
                <p className="text-sm text-gray-500">{grant}</p>
                <p className="font-bold text-lg">
                  {row.date === "TBC" || row.date === "TBA" ? row.date : `${row.day} ${prettyDate(row.date)}`}
                </p>
              </div>
            ))}
          </div>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            <span className="font-bold">SRD R370 processing:</span>{" "}
            {highlightedSrd?.status === "confirmed"
              ? `${highlightedSrd.day}. These are processing dates, not a guarantee of an individual deposit date.`
              : "announced separately after mid-month. The money is paid in batches in the last week of the month."}{" "}
            Check your own Pay Day on the{" "}
            <a href="https://srd.sassa.gov.za" className="font-bold text-primary-gold underline">SRD status portal</a>.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <NextLink href={`/dates/${highlighted.month_key}`} className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">Full {highlighted.label} schedule</NextLink>
            <NextLink href="/guides/fourth-payment-day-guide" className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">Additional payment day explained</NextLink>
            <NextLink href="/status-check" className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">Check your SASSA status</NextLink>
          </div>
          {highlightedSource && (
            <p className="text-xs text-gray-500 mt-4">
              Source: <a href={highlightedSource} target="_blank" rel="noopener noreferrer" className="underline">{highlighted.governance?.source ?? "SASSA official schedule"}</a>
            </p>
          )}
        </section>
      )}

      <section className="mb-12" aria-labelledby="monthly-schedule-heading">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <h2 id="monthly-schedule-heading" className="text-2xl md:text-3xl font-black">Monthly grant payment schedule</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Compare all grant dates in one place. Select a month for payment guidance and status checks.</p>
          </div>
          <span className="text-xs text-gray-500">FY 2026/2027</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {months.map((m) => {
            const rows = [
              { label: "Older Persons", row: m.older_persons },
              { label: "Disability", row: m.disability },
              { label: "Children's Grants", row: m.children },
              { label: "Additional / exception day", row: underReviewDisplay(m.under_review) },
            ];
            const srd = srdDisplay(m.srd, m.label);
            return (
              <NextLink key={m.month_key} href={"/dates/" + m.month_key} className="block group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-gold rounded-2xl">
                <Card className="h-full p-5 hover:shadow-lg transition-all border border-gray-100 dark:border-gray-800 group-hover:border-primary-gold/50">
                  <CardBody className="p-0 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-xl font-black group-hover:text-primary-gold transition-colors">{m.label}</h3>
                      <span className="text-xs font-bold text-primary-gold group-hover:underline">Full schedule →</span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                      {rows.map(({ label, row }) => (
                        <div key={label} className="min-w-0">
                          <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
                          <p className="text-sm font-bold text-gray-900 dark:text-white">{row.date === "TBC" || row.date === "TBA" ? row.date : prettyDate(row.date)}</p>
                          <p className="text-[11px] text-gray-500">{row.status === "confirmed" ? "SASSA confirmed" : "Awaiting confirmation"}</p>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-xl bg-primary-gold/10 px-3 py-2 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-gray-600 dark:text-gray-300">SRD R370</p>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">{srd.status === "confirmed" ? srd.day : "Dates announced monthly"}</p>
                      </div>
                      <span className="text-[10px] font-bold uppercase text-gray-600 dark:text-gray-300">{srd.status === "confirmed" ? "Announced" : "Check later"}</span>
                    </div>
                  </CardBody>
                </Card>
              </NextLink>
            );
          })}
        </div>
      </section>

      <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 mb-12">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FaCheckCircle className="text-primary-gold" /> How to confirm your personal pay date</h2>
        <ul className="space-y-3 text-gray-700 dark:text-gray-300">
          <li className="flex gap-3"><span className="w-2 h-2 bg-primary-gold rounded-full mt-2 flex-shrink-0"></span>Check the official <a href="https://srd.sassa.gov.za" className="font-bold text-primary-gold underline">SRD status portal</a> — it shows your own 'Pay Day' date.</li>
          <li className="flex gap-3"><span className="w-2 h-2 bg-primary-gold rounded-full mt-2 flex-shrink-0"></span>Dial USSD <span className="font-bold">*120*69277#</span> on any phone to check your status.</li>
          <li className="flex gap-3"><span className="w-2 h-2 bg-primary-gold rounded-full mt-2 flex-shrink-0"></span>Use the SASSA WhatsApp line on <span className="font-bold">082 601 0111</span> for quick answers.</li>
          <li className="flex gap-3"><span className="w-2 h-2 bg-primary-gold rounded-full mt-2 flex-shrink-0"></span>If your payment has not arrived 3 business days after your Pay Day, contact SASSA on <span className="font-bold">0800 60 10 11</span>.</li>
        </ul>
      </div>

      <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 mb-12">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FaQuestionCircle className="text-primary-gold" /> What does each SASSA status mean?</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
          The date you are paid depends on the status of your application. Understand what each status means and what to do next:
        </p>
        <div className="flex flex-wrap gap-3">
          <NextLink href="/status" className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">All status meanings</NextLink>
          <NextLink href="/status/approved" className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">Approved but no Pay Day</NextLink>
          <NextLink href="/status/pending" className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">Pending</NextLink>
          <NextLink href="/status/paid" className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">Paid</NextLink>
          <NextLink href="/status/declined" className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">Declined</NextLink>
          <NextLink href="/status/bank-details-pending" className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">Bank details pending</NextLink>
          <NextLink href="/guides/missing-grant-payment-guide" className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">Payment not reflecting</NextLink>
        </div>
      </div>

      <Divider className="my-16" />

      <section className="max-w-4xl mx-auto space-y-8">
        <h2 className="text-4xl font-black text-center">Frequently Asked Questions</h2>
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

      <section className="text-center mt-20">
        <Card className="bg-primary-black text-white p-12 rounded-[2rem]">
          <CardBody className="space-y-6">
            <h2 className="text-3xl font-black">Waiting for Your Payment?</h2>
            <p className="text-secondary-gray max-w-xl mx-auto">Check your application status to see if your grant is approved and when you'll be paid.</p>
            <LinkButton href="/status-check" color="primary" className="font-bold px-10 py-7 text-lg">Check SASSA Status</LinkButton>
          </CardBody>
        </Card>
      </section>
    </div>
  );
}
