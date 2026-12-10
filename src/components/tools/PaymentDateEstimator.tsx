"use client";

import React, { useMemo, useState } from "react";
import { FaCalendarAlt, FaCheckCircle, FaInfoCircle, FaClock } from "react-icons/fa";
import {
  PAYMENT_GRANTS,
  grantById,
  parseMonthValue,
  monthKey,
  monthLabel,
  projectDate,
  prettyDate,
  type PaymentGrantId,
} from "../../lib/tools/paymentDates";
import type { MonthSchedule } from "../../lib/payment-schedule";

const chipClass = (active: boolean): string =>
  `px-4 py-2 rounded-xl text-sm font-bold border transition-colors text-left ${
    active
      ? "bg-primary-black text-white border-primary-black dark:bg-primary-gold dark:text-primary-black dark:border-primary-gold"
      : "bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700"
  }`;

const todayMonthValue = (): string => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

interface Props {
  /** The published schedule, passed from the server so the client never re-reads the file. */
  months: MonthSchedule[];
}

type Outcome =
  | { kind: "confirmed"; date: string; endDate?: string; label: string }
  | { kind: "projected"; date: string; label: string }
  | { kind: "announced-later"; label: string };

export default function PaymentDateEstimator({ months }: Props) {
  const [grant, setGrant] = useState<PaymentGrantId>("older-persons");
  const [monthValue, setMonthValue] = useState(todayMonthValue());

  const selected = grantById(grant);
  const parsed = parseMonthValue(monthValue);

  const entry = useMemo(() => {
    if (!parsed) return undefined;
    return months.find((m) => m.month_key === monthKey(parsed.year, parsed.month));
  }, [months, parsed]);

  const outcome: Outcome | null = useMemo(() => {
    if (!parsed) return null;
    const label = monthLabel(parsed.year, parsed.month);

    if (!entry) {
      // No published record at all for this month. SRD has no fixed day, so it
      // cannot be projected; permanent grants follow the published pattern.
      if (selected.dayOfMonth === null) return { kind: "announced-later", label };
      return { kind: "projected", date: projectDate(parsed.year, parsed.month, selected.dayOfMonth), label };
    }

    const row = entry[selected.field];

    if (selected.dayOfMonth === null) {
      if (row.status === "confirmed" && /^\d{4}-\d{2}-\d{2}$/.test(row.date)) {
        return { kind: "confirmed", date: row.date, endDate: row.endDate, label };
      }
      return { kind: "announced-later", label };
    }

    if (row.status === "confirmed" && /^\d{4}-\d{2}-\d{2}$/.test(row.date)) {
      return { kind: "confirmed", date: row.date, label };
    }

    return { kind: "projected", date: projectDate(parsed.year, parsed.month, selected.dayOfMonth), label };
  }, [entry, parsed, selected]);

  return (
    <div className="rounded-3xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="bg-primary-gold/10 p-2 rounded-xl">
          <FaCalendarAlt className="text-primary-gold text-xl" />
        </div>
        <h2 className="text-xl font-black text-gray-900 dark:text-white">Work out a payment date</h2>
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-bold text-gray-700 dark:text-gray-300">1. Which grant?</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {PAYMENT_GRANTS.map((g) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={grant === g.id}
              onClick={() => setGrant(g.id)}
              className={chipClass(grant === g.id)}
            >
              {g.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="space-y-2">
        <label htmlFor="estimate-month" className="block text-sm font-bold text-gray-700 dark:text-gray-300">
          2. Which month?
        </label>
        <input
          id="estimate-month"
          type="month"
          value={monthValue}
          onChange={(e) => setMonthValue(e.target.value)}
          className="w-full sm:w-64 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-gold"
        />
        <p className="text-xs text-gray-500 dark:text-gray-400">
          The calendar uses SASSA&apos;s published dates for September 2026 to March 2027. For any other
          month the tool falls back to the normal pattern and labels the result an estimate.
        </p>
      </div>

      {outcome && (
        <div
          className={`space-y-3 rounded-2xl border p-5 ${
            outcome.kind === "confirmed"
              ? "border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10"
              : "border-primary-gold/30 bg-primary-gold/5"
          }`}
        >
          <div className="flex items-start gap-3">
            {outcome.kind === "confirmed" ? (
              <FaCheckCircle className="mt-0.5 flex-shrink-0 text-green-600" />
            ) : (
              <FaClock className="mt-0.5 flex-shrink-0 text-primary-gold" />
            )}
            <div className="space-y-1">
              <p className="font-black text-lg text-gray-900 dark:text-white">
                {selected.label} — {outcome.label}
              </p>

              {outcome.kind === "confirmed" && (
                <>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Confirmed by SASSA: <strong>{prettyDate(outcome.date)}</strong>
                    {outcome.endDate && outcome.endDate !== outcome.date ? (
                      <>
                        {" "}
                        and <strong>{prettyDate(outcome.endDate)}</strong>
                      </>
                    ) : null}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    You are paid in one batch on your own Pay Day, not on both dates. Check which batch
                    you are in on the official portal.
                  </p>
                </>
              )}

              {outcome.kind === "projected" && (
                <>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Estimated: <strong>{prettyDate(outcome.date)}</strong>
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    No SASSA announcement on file for this month yet. This is the normal pattern — the
                    day, moved forward if it lands on a weekend. SASSA also moves a payment off a public
                    holiday, which this estimate does not do.
                  </p>
                </>
              )}

              {outcome.kind === "announced-later" && (
                <>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Not announced yet. SRD R370 has no fixed day — SASSA announces it in the second half
                    of the month, usually around the 20th.
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Do not rely on a date from any site until SASSA has published it. When it is
                    confirmed, our payment calendar carries it.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {entry && (
        <div className="space-y-2">
          <p className="text-sm font-bold text-gray-700 dark:text-gray-300">
            Everything scheduled for {entry.label}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-200 dark:border-gray-700 text-left">
                  <th className="py-2 pr-4 font-black">Grant</th>
                  <th className="py-2 pr-4 font-black">Date</th>
                  <th className="py-2 font-black">Status</th>
                </tr>
              </thead>
              <tbody>
                {PAYMENT_GRANTS.map((g) => {
                  const row = entry[g.field];
                  const isConfirmed = row.status === "confirmed" && /^\d{4}-\d{2}-\d{2}$/.test(row.date);
                  return (
                    <tr key={g.id} className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-2 pr-4 font-bold text-gray-900 dark:text-white">{g.label}</td>
                      <td className="py-2 pr-4 text-gray-600 dark:text-gray-400">
                        {isConfirmed ? prettyDate(row.date) : row.day || "Not announced"}
                      </td>
                      <td className="py-2">
                        <span
                          className={
                            isConfirmed
                              ? "text-xs font-bold text-green-700 dark:text-green-400"
                              : "text-xs font-bold text-amber-600 dark:text-amber-400"
                          }
                        >
                          {isConfirmed ? "Confirmed" : "Not yet confirmed"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-500 dark:text-gray-400 flex items-start gap-2">
        <FaInfoCircle className="mt-0.5 flex-shrink-0 text-primary-gold" />
        <span>
          Permanent grant dates are published months in advance. SRD R370 is announced each month and
          changes — this tool will never show a projected SRD date, because a wrong date there causes
          people to miss a payment.
        </span>
      </p>
    </div>
  );
}
