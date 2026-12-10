/**
 * Payment-date rules for the estimator.
 *
 * Permanent grant payment days are a fixed pattern published by SASSA: Older
 * Persons on the 2nd, Disability on the 3rd, Children's grants on the 4th, each
 * moved to the next working day when it falls on a weekend. SRD R370 has no
 * fixed day — it is announced monthly in the second half of the month — so it is
 * never projected here.
 *
 * Nothing in this file decides a date for a month SASSA has already published:
 * callers look the month up in payment-schedule-forecast.json first and only
 * fall through to `projectDate` when there is no record at all. A projection is
 * always labelled as one.
 */

export type PaymentGrantId = "older-persons" | "disability" | "children" | "srd";

export interface PaymentGrant {
  id: PaymentGrantId;
  /** Short label used in the chip list and result. */
  label: string;
  /** Day of the month SASSA pays this grant, or null where it varies. */
  dayOfMonth: number | null;
  /** Explorer date field in payment-schedule-forecast.json. */
  field: "older_persons" | "disability" | "children" | "srd";
}

export const PAYMENT_GRANTS: PaymentGrant[] = [
  { id: "older-persons", label: "Older Persons", dayOfMonth: 2, field: "older_persons" },
  { id: "disability", label: "Disability", dayOfMonth: 3, field: "disability" },
  { id: "children", label: "Children's grants", dayOfMonth: 4, field: "children" },
  { id: "srd", label: "SRD R370", dayOfMonth: null, field: "srd" },
];

export function grantById(id: PaymentGrantId): PaymentGrant {
  return PAYMENT_GRANTS.find((g) => g.id === id) ?? PAYMENT_GRANTS[0];
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "2026-12" → { year: 2026, month: 12 } (one-based months). Null when invalid. */
export function parseMonthValue(value: string): { year: number; month: number } | null {
  const m = /^(\d{4})-(\d{2})$/.exec(value.trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  if (!Number.isFinite(year) || month < 1 || month > 12) return null;
  return { year, month };
}

/** Matches the month_key format in payment-schedule-forecast.json, e.g. "december-2026". */
export function monthKey(year: number, month: number): string {
  return `${MONTH_NAMES[month - 1].toLowerCase()}-${year}`;
}

export function monthLabel(year: number, month: number): string {
  return `${MONTH_NAMES[month - 1]} ${year}`;
}

function iso(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/**
 * The nth day of a month moved forward to the next weekday.
 *
 * This deliberately does NOT account for public holidays. SASSA also moves a
 * payment off a public holiday, and we have no verified holiday-shift table for
 * the months we project, so the caller presents the result as an estimate and
 * says so.
 */
export function projectDate(year: number, month: number, dayOfMonth: number): string {
  const d = new Date(Date.UTC(year, month - 1, dayOfMonth));
  while (d.getUTCDay() === 0 || d.getUTCDay() === 6) {
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return iso(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
}

/** "2026-12-02" → "Wednesday 2 December 2026". Returns the input when unparseable. */
export function prettyDate(isoDate: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!m) return isoDate;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  const weekday = d.toLocaleDateString("en-ZA", { weekday: "long", timeZone: "UTC" });
  return `${weekday} ${Number(m[3])} ${MONTH_NAMES[Number(m[2]) - 1]} ${Number(m[1])}`;
}

/** Whole months from `from` to `to`, both inclusive. 0 when `to` is not after `from`. */
export function monthsBetween(from: { year: number; month: number }, to: { year: number; month: number }): number {
  const diff = (to.year - from.year) * 12 + (to.month - from.month);
  return diff > 0 ? diff : 0;
}
