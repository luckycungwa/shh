import React from "react";
import type { Metadata } from "next";
import JsonLd from "../../../components/JsonLd";
import ToolShell from "../../../components/tools/ui/ToolShell";
import PaymentDateEstimator from "../../../components/tools/PaymentDateEstimator";
import { buildMetadata } from "../../../lib/seo";
import { breadcrumbSchema, faqPageSchema } from "../../../lib/schema";
import { readForecast } from "../../../lib/payment-schedule";
import { getFact } from "../../../lib/canonical-facts";

const factOrNull = (key: string): string | null => {
  const raw = getFact(key);
  return raw.startsWith("{{") || raw.trim() === "" ? null : raw;
};

const HELPLINE = factOrNull("sassa_helpline");

// The estimator reads the same forecast file the calendar does, so revalidate
// on the same interval and a newly confirmed date appears without a rebuild.
export const revalidate = 900;

export const metadata: Metadata = buildMetadata({
  title: "SASSA Payment Date Estimator (2026)",
  description:
    "Pick a grant and a month to see the confirmed or estimated SASSA payment date. Confirmed dates come from SASSA's published schedule; estimates are labelled.",
  path: "/tools/payment-date-estimator",
});

const faqs = [
  {
    q: "When are SASSA grants paid each month?",
    a: "Older Persons grants are paid on the 2nd, Disability grants on the 3rd, and Children's grants on the 4th. When one of those days falls on a weekend it moves to the next working day, and SASSA also moves a payment off a public holiday.",
  },
  {
    q: "Why is the SRD R370 payment date different every month?",
    a: "SRD R370 has no fixed payment day. SASSA announces the dates each month, usually in the second half of the month around the 20th. That is why this tool will not estimate an SRD date — it shows \"not announced yet\" until SASSA publishes it.",
  },
  {
    q: "Is this the official SASSA payment date?",
    a: "Where SASSA has published the date, this tool shows it exactly as published and marks it Confirmed. Where a month is beyond the published schedule, it shows the normal pattern and marks it Estimated. The estimate does not account for public-holiday moves, so confirm it against SASSA's announcement before you rely on it.",
  },
  {
    q: "Why did my neighbour get paid on a different day?",
    a: "For SRD, applicants are split into batches and paid on different days in the same window, based on the Pay Day on their own record. For permanent grants the payment day is the same for everyone, but the money can take one to three business days to show in your account depending on your bank.",
  },
  {
    q: "What if my payment date has passed and nothing arrived?",
    a: `Check the grant is still active and the payment method is correct before you assume it is lost. The usual causes are a suspended grant, a Gold Card that was replaced by a Postbank Black Card, or bank details that did not verify. If it is still missing three business days after the payment day, call ${HELPLINE ?? "the SASSA helpline"} or visit an office with your ID.`,
  },
];

export default function PaymentDateEstimatorPage() {
  const months = readForecast();

  return (
    <ToolShell
      title="SASSA Payment Date Estimator"
      intro={
        <>
          Choose a grant and a month to see when it is paid. Confirmed dates are taken from
          SASSA&apos;s published schedule; anything beyond it is shown as an estimate and labelled as
          one.
        </>
      }
      path="/tools/payment-date-estimator"
      schema={
        <>
          <JsonLd
            data={breadcrumbSchema([
              { name: "Home", slug: "/" },
              { name: "Tools", slug: "/tools" },
              { name: "Payment Date Estimator", slug: "/tools/payment-date-estimator" },
            ])}
          />
          <JsonLd data={faqPageSchema(faqs)} />
        </>
      }
      nextSteps={[
        {
          title: "Full SASSA payment calendar",
          url: "/payment-calendar",
          description: "Every confirmed date for the current and next month, grant by grant.",
        },
        {
          title: "Approved but no payment date",
          url: "/status/approved",
          description: "What Approved means, how long the Pay Day takes, and what to check next.",
        },
        {
          title: "Payment missing after the date",
          url: "/guides/missing-grant-payment-guide",
          description: "Work through the reasons a payment does not arrive in order.",
        },
      ]}
    >
      <PaymentDateEstimator months={months} />

      <section className="space-y-6 pt-4">
        <h2 className="text-2xl font-black">How the payment dates work</h2>
        <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>
            SASSA runs two different payment systems, and the difference explains almost every
            question about dates.
          </p>
          <p>
            <strong>Permanent grants</strong> — Older Persons, Disability, Children&apos;s and the
            related grants — follow a fixed monthly pattern. Older Persons is paid on the 2nd,
            Disability on the 3rd, and Children&apos;s grants on the 4th. If one of those days lands on
            a Saturday or Sunday it moves forward to the next working day, and SASSA also moves a
            payment off a public holiday.
          </p>
          <p>
            <strong>SRD R370</strong> is different. It is announced every month, in the second half of
            the month, and paid across more than one day. You are paid on your own Pay Day, which you
            can see on the official SRD portal — not on every date in the window.
          </p>
        </div>
      </section>
    </ToolShell>
  );
}
