import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { LinkButton, Chip, Card, CardBody, Divider } from "@/components/ui/nextui";
import { FaQuestionCircle, FaCheckCircle } from "react-icons/fa";
import NextLink from "next/link";
import JsonLd from "../../components/JsonLd";
import EditorialMeta from "../../components/EditorialMeta";
import { buildMetadata } from "../../lib/seo";
import { breadcrumbSchema, faqPageSchema, paymentScheduleSchema } from "../../lib/schema";
import { SITE_CONFIG, isMonthPast } from "../../lib/config";
import { readForecast, srdDisplay, underReviewDisplay, getDisplayedMonth, type GrantDateRow, type MonthSchedule } from "../../lib/payment-schedule";

export const revalidate = 900;

export async function generateMetadata(): Promise<Metadata> {
  const months = readForecast();
  const month = getDisplayedMonth(months);
  const label = month?.label ?? "2026";
  const index = month ? months.findIndex((m) => m.month_key === month.month_key) : -1;
  const next = index >= 0 ? months[index + 1] : undefined;
  const nextLabel = next?.label;
  const srdConfirmed = month?.srd.status === "confirmed";
  const srdDays = month?.srd.day
    ? month.srd.day.replace(/\b(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b\s*/gi, "").replace(/\s{2,}/g, " ").trim()
    : "";

  return buildMetadata({
    title: nextLabel
      ? `SASSA Payment Dates ${label} & ${nextLabel} | SRD R370`
      : `SASSA Payment Dates ${label} & SRD R370`,
    description: month
      ? nextLabel
        ? srdConfirmed
          ? `SRD R370 ${srdDays}. SASSA payment dates for ${label} and ${nextLabel}, with the full 2026/2027 grant calendar.`
          : `SASSA payment dates for ${label} and ${nextLabel}: Older Persons, Disability, Children's and SRD R370, plus the full 2026/2027 grant calendar. SRD R370 dates are announced monthly.`
        : `SASSA payment dates for ${label}: Older Persons ${shortDate(month.older_persons.date)}, Disability ${shortDate(month.disability.date)}, Children's ${shortDate(month.children.date)}. ${srdConfirmed ? `SRD R370 ${shortDate(month.srd.date)}.` : "SRD R370 not announced yet."}`
      : "Full SASSA 2026/2027 payment calendar for Older Persons, Disability, Children's and SRD R370 grants.",
    path: "/payment-calendar",
    noTemplate: true,
    ogImage: {
      url: "/images/sassa-payment-calendar-2026-2027.svg",
      width: 1200,
      height: 630,
      alt: "SASSA Help Hub payment calendar 2026–2027 for Older Persons, Disability, Children's and SRD R370 grants",
    },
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

// Compact "2 Dec" form used in the meta description, where the title already
// carries the month and year and the 160-character budget is tight.
function shortDate(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const [, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTH_NAMES[month - 1].slice(0, 3)}`;
}

function buildFaqs(month: MonthSchedule, srd: GrantDateRow, srdConfirmed: boolean) {
  const confirmedPermanent = [
    { name: "Older Persons", row: month.older_persons },
    { name: "Disability", row: month.disability },
    { name: "Children's", row: month.children },
  ].filter(({ row }) => row.status === "confirmed" && row.date !== "TBA" && row.date !== "TBC");

  const dateSummary = confirmedPermanent.length
    ? confirmedPermanent.map(({ name, row }) => `${name} on ${row.day} ${prettyDate(row.date)}`).join(", ")
    : `SASSA has not yet confirmed the permanent-grant dates for ${month.label}`;

  const faqs = [
    {
      q: `When are the SASSA ${month.label} payment dates?`,
      a: `${dateSummary}.${srdConfirmed ? ` SRD R370 is paid on ${srd.day}.` : ` SASSA has not announced the SRD R370 dates for ${month.label} yet; they are usually announced after mid-month.`}`,
    },
    {
      q: `Have the SRD R370 dates for ${month.label} been announced?`,
      a: srdConfirmed
        ? `Yes. SASSA's SRD R370 processing dates for ${month.label} are ${srd.day}. These are batch-processing dates, not a guarantee that every beneficiary is paid on both days. Check your personal Pay Day on the official SRD portal (srd.sassa.gov.za).`
        : `No. SASSA has not announced the SRD R370 dates for ${month.label} yet. They are usually announced after mid-month. Check the official SRD portal (srd.sassa.gov.za) for your own Pay Day.`,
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

  if (month.month_key === "november-2026") {
    faqs.unshift({
      q: "Why were the November 2026 SASSA dates moved earlier?",
      a: "SASSA brought the November cycle forward ahead of the Local Government Elections so payments would not clash with the election period. National Treasury approved the revised dates, and all eligible beneficiaries are still paid.",
    });
  }

  return faqs;
}

function dateLine(row: GrantDateRow): string {
  if (row.date === "TBC" || row.date === "TBA") return `${row.date} — not yet announced`;
  return `${row.day} ${prettyDate(row.date)}`;
}

export default function PaymentCalendarPage() {
  const months = readAll();
  const month = getDisplayedMonth(months) ?? months[0];
  if (!month) return null;
  const monthIndex = months.findIndex((m) => m.month_key === month.month_key);
  const nextLabel = monthIndex >= 0 ? months[monthIndex + 1]?.label : undefined;

  const srd = srdDisplay(month.srd, month.label);
  const underReview = underReviewDisplay(month.under_review);
  const srdConfirmed = month.srd.status === "confirmed";
  const permanentConfirmed = [month.older_persons, month.disability, month.children, month.under_review].every(
    (row) => row.status === "confirmed",
  );
  const sourceURL = month.governance?.sourceURL;
  const sourceLabel = month.month_key === "november-2026"
    ? "SASSA media statement, 14 October 2026"
    : "SASSA official 2026/2027 payment schedule";
  const faqs = buildFaqs(month, srd, srdConfirmed);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <JsonLd data={breadcrumbSchema([
        { name: "Home", slug: "/" },
        { name: "Payment Calendar", slug: "/payment-calendar" },
      ])} />
      <JsonLd data={faqPageSchema(faqs)} />
      <JsonLd
        data={paymentScheduleSchema(
          // Structured data lists only the current and upcoming months. Past
          // months remain visible below as a comparison reference, but are not
          // advertised as upcoming Event entries.
          months.filter((m) => !isMonthPast(m.month, m.year)).flatMap((m) => {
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
          SASSA Payment Dates: {month.label}{nextLabel ? ` & ${nextLabel}` : ""}
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">
          Check when SASSA pays the Older Persons, Disability, Children's and SRD R370 grants.
          The {permanentConfirmed ? "confirmed" : "latest"} {month.label} dates are below, with every other month in one place.
        </p>
        <div className="max-w-3xl">
          <EditorialMeta lastVerified={month.governance?.lastVerified ?? "2026-11-12"} />
        </div>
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

      <section className="mb-12 bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Chip color={permanentConfirmed ? "success" : "warning"} variant="flat" size="sm" className="font-bold uppercase text-xs">
            {permanentConfirmed ? "Confirmed" : "Partly confirmed"}
          </Chip>
          {month.governance?.lastVerified && (
            <span className="text-xs text-gray-500">Schedule checked {prettyDate(month.governance.lastVerified)} — source below</span>
          )}
        </div>
        <h2 className="text-3xl font-black mb-3">{month.label} SASSA payment dates</h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6 max-w-3xl">
          {permanentConfirmed
            ? `SASSA's published 2026/2027 schedule confirms these ${month.label} dates.`
            : `SASSA has not confirmed every ${month.label} date yet; anything still pending is marked below.`}{" "}
          {srdConfirmed
            ? "SRD R370 processing dates are announced for this month; check your personal Pay Day on the official SRD portal."
            : `SRD R370 dates are announced separately each month and have not been announced for ${month.label} yet.`}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {[
            { grant: "Older Persons Grant", row: month.older_persons },
            { grant: "Disability Grant", row: month.disability },
            { grant: "Children's Grants", row: month.children },
            { grant: "Fourth payment day (grants under review)", row: underReview },
          ].map(({ grant, row }) => (
            <div key={grant} className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-100 dark:border-gray-700">
              <p className="text-sm text-gray-500">{grant}</p>
              <p className="font-bold text-lg">{dateLine(row)}</p>
              <p className="text-[11px] text-gray-500">{row.status === "confirmed" ? "SASSA confirmed" : "Not yet announced"}</p>
            </div>
          ))}
        </div>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {srdConfirmed ? (
            <>
              <span className="font-bold">SRD R370 processing:</span> {srd.day}. These are processing dates, not a guarantee of an individual deposit date. Check your own Pay Day on the{" "}
              <a href="https://srd.sassa.gov.za" className="font-bold text-primary-gold underline">SRD status portal</a>.
            </>
          ) : (
            <>
              <span className="font-bold">SRD R370:</span> SASSA has not announced the {month.label} SRD dates yet. They are usually announced after mid-month. Check your own Pay Day on the{" "}
              <a href="https://srd.sassa.gov.za" className="font-bold text-primary-gold underline">SRD status portal</a>.
            </>
          )}
        </p>
        <div className="flex flex-wrap gap-3 mt-6">
          <NextLink href={`/dates/${month.month_key}`} className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">Full {month.label} schedule</NextLink>
          <NextLink href="/guides/fourth-payment-day-guide" className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">Fourth payment day explained</NextLink>
          <NextLink href="/status-check" className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">Check your SASSA status</NextLink>
          <NextLink href="/status-check-permanent-grants" className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">Old age, disability &amp; child status</NextLink>
          <NextLink href="/tools/payment-date-estimator" className="text-sm font-bold text-primary-gold bg-primary-gold/5 px-4 py-2 rounded-full border border-primary-gold/20 hover:bg-primary-gold/10 transition-colors">Payment date estimator</NextLink>
        </div>
        {sourceURL && (
          <p className="text-xs text-gray-500 mt-4">
            Source: <a href={sourceURL} target="_blank" rel="noopener noreferrer" className="underline">{sourceLabel}</a>
          </p>
        )}
      </section>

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
