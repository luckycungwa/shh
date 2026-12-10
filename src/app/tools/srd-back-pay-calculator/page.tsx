import React from "react";
import type { Metadata } from "next";
import JsonLd from "../../../components/JsonLd";
import ToolShell from "../../../components/tools/ui/ToolShell";
import SrdBackPayCalculator from "../../../components/tools/SrdBackPayCalculator";
import { buildMetadata } from "../../../lib/seo";
import { breadcrumbSchema, faqPageSchema } from "../../../lib/schema";
import { getFact } from "../../../lib/canonical-facts";

const factOrNull = (key: string): string | null => {
  const raw = getFact(key);
  return raw.startsWith("{{") || raw.trim() === "" ? null : raw;
};

const SRD_AMOUNT = factOrNull("srd_grant_amount");
const HELPLINE = factOrNull("sassa_helpline");

export const metadata: Metadata = buildMetadata({
  title: "SRD Back-Pay Calculator (2026)",
  description:
    "Estimate how much SRD R370 back-pay you may be owed if you were approved for months that were never paid. Free, browser-only tool.",
  path: "/tools/srd-back-pay-calculator",
});

const faqs = [
  {
    q: "How is SRD back-pay calculated?",
    a: `Back-pay is the monthly amount multiplied by the number of months you were approved but not paid. At ${SRD_AMOUNT ?? "the current SRD amount"} a month, being approved for October but first paid in December works out to two months, not three.`,
  },
  {
    q: "Does an approved appeal guarantee back-pay?",
    a: "No. An approved appeal sets aside the declined decision, but payment timing is a separate step. The tribunal decides the appeal; SASSA schedules the payment. Do not treat an appeal outcome on its own as a promise of a payment date.",
  },
  {
    q: "Do I get back-pay for months I was declined and never appealed?",
    a: "No. A declined month is a decision against you. If you did not appeal it inside the 90-day window, it is not back-pay owed — it is a closed month. The grant can only be considered again from a later application or a successful appeal.",
  },
  {
    q: "How long does SRD back-pay take to pay out?",
    a: `SASSA does not publish a standard turnaround for back-pay. It is usually paid in a batch rather than on demand, and it can be split across more than one transfer. Check the months showing against your record on the official SRD portal${
      HELPLINE ? ` or call ${HELPLINE}` : ""
    } rather than waiting on a date you were given informally.`,
  },
  {
    q: "Is this calculator a claim?",
    a: "No. It estimates an amount from two dates you enter. SASSA decides what is owed and when it is paid. Use the figure to know what to ask about, then confirm the actual months on the official SRD portal.",
  },
];

export default function SrdBackPayCalculatorPage() {
  return (
    <ToolShell
      title="SRD Back-Pay Calculator"
      intro={
        <>
          If you were approved for months that were never paid, this works out roughly how much is
          owed. It counts approved months only — a decline you did not appeal is not back-pay.
        </>
      }
      path="/tools/srd-back-pay-calculator"
      schema={
        <>
          <JsonLd
            data={breadcrumbSchema([
              { name: "Home", slug: "/" },
              { name: "Tools", slug: "/tools" },
              { name: "SRD Back-Pay Calculator", slug: "/tools/srd-back-pay-calculator" },
            ])}
          />
          <JsonLd data={faqPageSchema(faqs)} />
        </>
      }
      nextSteps={[
        {
          title: "Approved but no payment date",
          url: "/status/approved",
          description: "What Approved means, how long a Pay Day takes, and when to query it.",
        },
        {
          title: "Reapply vs appeal",
          url: "/guides/srd-reapplication",
          description: "Which route restores a lost month, and which one cannot back-pay.",
        },
        {
          title: "Check your SRD status",
          url: "/status-check",
          description: "See the months SASSA shows for you on the official portal.",
        },
      ]}
    >
      <SrdBackPayCalculator />

      <section className="space-y-6 pt-4">
        <h2 className="text-2xl font-black">Why back-pay is smaller than people expect</h2>
        <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>
            The common assumption is that being approved means every month since you applied is owed.
            It does not work that way. Back-pay runs from the point SASSA approved you, and only for
            months you were approved. Everything before that is either a month you were declined — a
            closed decision — or a month you did not qualify for at the time.
          </p>
          <p>
            The second assumption is that a successful appeal pays out automatically. An appeal can set
            aside a declined decision, but the payment still has to be scheduled by SASSA. Our{" "}
            <strong>appeals</strong> guides cover that split: what the tribunal decides, and what
            SASSA then does.
          </p>
          <p>
            If a month is inside its 90-day window and was declined, appeal it rather than waiting for
            back-pay that will not come. If it is outside the window, a new application can cover you
            from the current assessment onward, but it cannot reopen the old months.
          </p>
        </div>
      </section>
    </ToolShell>
  );
}
