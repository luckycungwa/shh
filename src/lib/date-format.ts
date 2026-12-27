/**
 * Format ISO dates for display in bylines and editorial notes.
 *
 * Governance dates are stored as `YYYY-MM-DD` in
 * public/data/payment-schedule-forecast.json. Rendering that raw ("Updated:
 * 2026-12-09") reads like a database field rather than a published date, so
 * pages show `9 December 2026`.
 *
 * Parsing is done manually rather than through `new Date("2026-12-09")` because
 * that constructor treats a bare ISO date as UTC midnight — in any timezone
 * behind UTC it renders as the previous day.
 *
 * Anything that is not a bare ISO date ("TBC", "TBA", "September 2026") is
 * returned unchanged, so callers can pass governance placeholders safely.
 */

const MONTHS = [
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

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function formatLongDate(value: string): string {
  const input = (value ?? "").trim();
  const match = ISO_DATE.exec(input);
  if (!match) return value;
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) return value;
  return `${day} ${MONTHS[monthIndex]} ${year}`;
}
