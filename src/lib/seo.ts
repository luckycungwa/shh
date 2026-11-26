import { SITE_CONFIG } from "./config";
import type { Metadata } from "next";

const BRAND_SUFFIX = " | SASSA Help Hub";
const BRAND_NAME = "SASSA Help Hub";

// Search engines generally truncate titles beyond ~60 characters and meta
// descriptions beyond ~160. We only ever shorten strings that exceed these
// caps, and never below a floor where meaning would be lost — if a string
// cannot be safely shortened, the original is preserved unchanged.
const TITLE_LIMIT = 60;
const TITLE_FLOOR = 25;
const DESC_LIMIT = 160;
const DESC_FLOOR = 70;

// Trailing punctuation and connector words that must never end a trimmed
// title/description ("...how to apply for", "SRD grant —", "...(Online &").
const TRAILING_PUNCT = /[\s\-–—|:,;.!?&+/]+$/;
const TRAILING_STOPWORD =
  /\s+(?:and|or|but|nor|the|a|an|of|to|for|with|in|on|at|by|from|as|is|are|was|were|be|been|being|that|which|who|whom|whose|your|you|we|our|it|its|this|these|those|how|why|what|when|where|so|if|then|than|into|over|under|about|after|before|between|during|without|within|vs|versus|amid|per)$/i;

/** Trim trailing punctuation and dangling connector words without touching the interior. */
function tidyEnd(input: string): string {
  let out = input.trim();
  for (let i = 0; i < 10; i += 1) {
    const next = out.replace(TRAILING_STOPWORD, "").replace(TRAILING_PUNCT, "").trim();
    if (next === out) break;
    out = next;
  }
  // Drop an unclosed opening bracket and everything after it.
  const opens = (out.match(/\(/g) || []).length;
  const closes = (out.match(/\)/g) || []).length;
  if (opens > closes) {
    const at = out.lastIndexOf("(");
    if (at > 0) out = out.slice(0, at).replace(TRAILING_PUNCT, "").trim();
  }
  return out;
}

/** Longest prefix of `text` within `budget`, cut on the last whole-word boundary. */
function trimToBudget(text: string, budget: number): string {
  if (text.length <= budget) return text;
  const head = text.slice(0, budget);
  const space = head.lastIndexOf(" ");
  return (space > 0 ? head.slice(0, space) : head.replace(TRAILING_PUNCT, "")).trimEnd();
}

// Separators that mark a deliberate phrase boundary in a title ("... 2026 | Full
// Grant Calendar", "Sources Policy — Where ..."). Cutting here leaves a complete
// phrase instead of a dangling half-sentence such as "... November 2026 | Full".
const TITLE_BOUNDARY = /\s(?:\||—|–|-)\s|:\s/g;

/** Index of the last natural phrase boundary inside `head`, or -1. */
function lastBoundary(head: string): number {
  let at = -1;
  for (const match of head.matchAll(TITLE_BOUNDARY)) {
    if (match.index !== undefined) at = match.index;
  }
  return at;
}

/** True when quotes/apostrophes are evenly paired (i.e. we did not cut inside one). */
function quotesBalanced(text: string): boolean {
  return (text.match(/'/g) || []).length % 2 === 0 && (text.match(/"/g) || []).length % 2 === 0;
}

/**
 * Shorten a title that would overflow search-result width while preserving the
 * leading keyword phrase. `withBrand` accounts for the " | SASSA Help Hub"
 * suffix the root layout appends, so the result fits the cap once rendered.
 * Returns the original unchanged when it already fits or cannot be safely
 * shortened.
 */
export function clampTitle(raw: string, withBrand = true): string {
  const base = (raw ?? "").trim();
  if (!base) return base;
  const budget = TITLE_LIMIT - (withBrand ? BRAND_SUFFIX.length : 0);
  if (base.length <= budget) return base;
  const head = base.slice(0, budget);

  // Prefer cutting at a deliberate separator when that leaves a substantial
  // leading phrase ("SASSA SRD Status Check November 2026: Independent Guide…").
  // A separator that arrives too early is ignored in favour of a word cut.
  const boundary = lastBoundary(head);
  if (boundary >= 35) {
    const atBoundary = tidyEnd(head.slice(0, boundary));
    if (atBoundary.length >= TITLE_FLOOR) return atBoundary;
  }

  const cut = tidyEnd(trimToBudget(base, budget));
  // Never publish a title that stops inside a quote ("SASSA Status: 'Alternative
  // Income"). Fall back to the text before the unmatched quote.
  if (!quotesBalanced(cut)) {
    const openQuote = Math.max(cut.lastIndexOf("'"), cut.lastIndexOf('"'));
    const safe = tidyEnd(cut.slice(0, Math.max(openQuote, 0)));
    if (safe.length >= TITLE_FLOOR) return safe;
    return base;
  }
  return cut.length >= TITLE_FLOOR ? cut : base;
}

/**
 * Shorten a meta description that would overflow search-result width, ending on
 * a sentence boundary when possible (otherwise a whole word). Returns the
 * original unchanged when it already fits or cannot be safely shortened.
 */
export function clampDescription(raw: string): string {
  const text = (raw ?? "").trim();
  if (text.length <= DESC_LIMIT) return text;
  const head = text.slice(0, DESC_LIMIT);
  let sentenceEnd = -1;
  for (const mark of [". ", "! ", "? "]) {
    const at = head.lastIndexOf(mark);
    if (at > sentenceEnd) sentenceEnd = at + 1;
  }
  if (sentenceEnd >= DESC_FLOOR) return head.slice(0, sentenceEnd).trim();
  const cut = tidyEnd(trimToBudget(text, DESC_LIMIT));
  return cut.length >= DESC_FLOOR ? cut : text;
}

export function buildMetadata(
  overrides: {
    title?: string;
    description?: string;
    path: string;
    ogTitle?: string;
    ogDescription?: string;
    ogType?: "website" | "article";
    noTemplate?: boolean;
    robots?: { index?: boolean; follow?: boolean };
    ogImage?: { url: string; width?: number; height?: number; alt: string };
  }
): Partial<Metadata> {
  const url = `${SITE_CONFIG.url}${overrides.path}`;
  // Titles that already contain the brand name must not also receive the
  // root layout's " | SASSA Help Hub" suffix (which would duplicate it), so
  // they render as an absolute title.
  const rawTitle = (overrides.title ?? "").trim();
  const titleHasBrand = !!rawTitle && rawTitle.toLowerCase().includes(BRAND_NAME.toLowerCase());
  // Always shape the title to the full 60-character width first, then append the
  // brand suffix only when it still fits. Truncating a good title to make room
  // for a brand nobody searches for is the worse trade — it produced snippets
  // like "SASSA Payment Dates November 2026 | Full | SASSA Help Hub".
  const title = rawTitle ? clampTitle(rawTitle, false) : undefined;
  const fitsWithBrand = !!title && title.length + BRAND_SUFFIX.length <= TITLE_LIMIT;
  const absoluteTitle = overrides.noTemplate || titleHasBrand || !fitsWithBrand;
  const description = overrides.description ? clampDescription(overrides.description) : undefined;
  const ogTitle = overrides.ogTitle ? clampTitle(overrides.ogTitle, false) : title;
  const ogDescription = overrides.ogDescription ? clampDescription(overrides.ogDescription) : description;
  const ogImage = overrides.ogImage
    ? { ...overrides.ogImage, url: overrides.ogImage.url.startsWith("http") ? overrides.ogImage.url : `${SITE_CONFIG.url}${overrides.ogImage.url}` }
    : { url: `${SITE_CONFIG.url}/logo.png`, width: 790, height: 790, alt: `${SITE_CONFIG.name} logo` };
  return {
    ...(title && {
      title: absoluteTitle
        ? { absolute: title }
        : { default: title, template: "%s | SASSA Help Hub" },
    }),
    ...(description && { description }),
    alternates: { canonical: url },
    robots: overrides.robots ?? { index: true, follow: true },
    openGraph: {
      title: ogTitle || SITE_CONFIG.name,
      description: ogDescription || SITE_CONFIG.description,
      url,
      siteName: SITE_CONFIG.name,
      locale: "en_ZA",
      type: overrides.ogType || "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle || SITE_CONFIG.name,
      description: ogDescription || SITE_CONFIG.description,
      images: [ogImage.url],
    },
  };
}
