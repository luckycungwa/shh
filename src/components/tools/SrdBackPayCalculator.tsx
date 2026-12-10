"use client";

import React, { useMemo, useState } from "react";
import { FaCalculator, FaInfoCircle, FaExclamationTriangle, FaCheckCircle } from "react-icons/fa";
import { getFact } from "../../lib/canonical-facts";
import { parseMonthValue, monthLabel, monthsBetween } from "../../lib/tools/paymentDates";

const factOrNull = (key: string): string | null => {
  const raw = getFact(key);
  return raw.startsWith("{{") || raw.trim() === "" ? null : raw;
};

const parseAmount = (raw: string | null): number | null => {
  if (!raw) return null;
  const n = Number(raw.replace(/[^\d]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
};

const SRD_AMOUNT = parseAmount(factOrNull("srd_grant_amount"));
const SRD_AMOUNT_LABEL = factOrNull("srd_grant_amount");
const HELPLINE = factOrNull("sassa_helpline");

const formatRand = (value: number): string =>
  "R" + String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

const shiftMonth = (delta: number): string => {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth() + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

export default function SrdBackPayCalculator() {
  const [approvedValue, setApprovedValue] = useState(shiftMonth(-2));
  const [paidValue, setPaidValue] = useState(shiftMonth(0));

  const approved = parseMonthValue(approvedValue);
  const paid = parseMonthValue(paidValue);

  const result = useMemo(() => {
    if (!approved || !paid || SRD_AMOUNT === null) return null;
    const months = monthsBetween(approved, paid);
    // The last month still owed is the month before the first month paid.
    const previous = new Date(Date.UTC(paid.year, paid.month - 2, 1));
    return {
      months,
      amount: months * SRD_AMOUNT,
      approvedLabel: monthLabel(approved.year, approved.month),
      lastOwedLabel: monthLabel(previous.getUTCFullYear(), previous.getUTCMonth() + 1),
      paidLabel: monthLabel(paid.year, paid.month),
    };
  }, [approved, paid]);

  const inputClass =
    "w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-gold";

  return (
    <div className="rounded-3xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="bg-primary-gold/10 p-2 rounded-xl">
          <FaCalculator className="text-primary-gold text-xl" />
        </div>
        <h2 className="text-xl font-black text-gray-900 dark:text-white">Estimate unpaid SRD months</h2>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
        Enter the first month you were <strong>approved</strong> for and the first month you were
        actually paid. The difference is the number of months still owed, at{" "}
        {SRD_AMOUNT_LABEL ?? "the published SRD amount"} each.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="approved-month" className="block text-sm font-bold text-gray-700 dark:text-gray-300">
            First month approved
          </label>
          <input
            id="approved-month"
            type="month"
            value={approvedValue}
            onChange={(e) => setApprovedValue(e.target.value)}
            className={inputClass}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="paid-month" className="block text-sm font-bold text-gray-700 dark:text-gray-300">
            First month actually paid
          </label>
          <input
            id="paid-month"
            type="month"
            value={paidValue}
            onChange={(e) => setPaidValue(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {SRD_AMOUNT === null ? (
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
          Our verified data does not include the current SRD amount, so this calculator cannot work out an
          amount. Confirm the monthly figure on the official SRD portal before relying on any number.
        </p>
      ) : (
        result && (
          <div
            className={`space-y-3 rounded-2xl border p-5 ${
              result.months > 0
                ? "border-primary-gold/30 bg-primary-gold/5"
                : "border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10"
            }`}
          >
            <div className="flex items-start gap-3">
              {result.months > 0 ? (
                <FaExclamationTriangle className="mt-0.5 flex-shrink-0 text-primary-gold" />
              ) : (
                <FaCheckCircle className="mt-0.5 flex-shrink-0 text-green-600" />
              )}
              <div className="space-y-2">
                {result.months > 0 ? (
                  <>
                    <p className="font-black text-lg text-gray-900 dark:text-white">
                      Up to {result.months} month{result.months === 1 ? "" : "s"} ·{" "}
                      {formatRand(result.amount)}
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {result.approvedLabel === result.lastOwedLabel
                        ? result.approvedLabel
                        : `${result.approvedLabel} to ${result.lastOwedLabel}`}{" "}
                      is {result.months} month{result.months === 1 ? "" : "s"} at{" "}
                      {formatRand(SRD_AMOUNT)} each.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-black text-lg text-gray-900 dark:text-white">
                      No unpaid months on these dates
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      You were paid from {result.paidLabel}, which is the month you were approved or
                      earlier, so nothing is outstanding on this calculation.
                    </p>
                  </>
                )}

                <ul className="space-y-1 pt-1">
                  {[
                    "This counts approved months only. A month you were declined and did not appeal is not owed.",
                    "An approved appeal sets aside the decision, but it does not by itself set the payment date.",
                    "SASSA may pay back-pay in a batch, and it can be split across more than one transfer.",
                  ].map((c) => (
                    <li key={c} className="text-xs text-gray-600 dark:text-gray-400 flex items-start gap-2">
                      <FaInfoCircle className="mt-0.5 flex-shrink-0 text-primary-gold" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Check the months SASSA shows for you on the official SRD portal
                  {HELPLINE ? `, or call ${HELPLINE}` : ""}. This is an estimate of an amount, not a
                  claim.
                </p>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}
