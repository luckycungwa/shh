import { SITE_CONFIG, AUTHOR_CONFIG } from "./config";

/**
 * Person schema for the named editor. Only fields verified on this site are
 * emitted; `sameAs` is omitted entirely when no real profile URLs exist, so we
 * never assert a social presence we cannot prove.
 */
export function personSchema(input?: {
  name?: string;
  url?: string;
  jobTitle?: string;
  description?: string;
  sameAs?: string[];
  worksFor?: { name: string; url?: string };
  email?: string;
  location?: string;
}) {
  const {
    name = AUTHOR_CONFIG.name,
    url = AUTHOR_CONFIG.url,
    jobTitle = AUTHOR_CONFIG.role,
    description,
    sameAs = AUTHOR_CONFIG.sameAs,
    worksFor = { name: AUTHOR_CONFIG.publisher },
    email = AUTHOR_CONFIG.email,
    location = AUTHOR_CONFIG.location,
  } = input ?? {};
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    url,
    jobTitle,
    ...(description ? { description } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(worksFor ? { worksFor: { "@type": "Organization", ...worksFor } } : {}),
    ...(email ? { email } : {}),
    ...(location ? { address: { "@type": "PostalAddress", addressLocality: location, addressCountry: "ZA" } } : {}),
  };
}

/** Site-level publisher entity, consistent with the Organization emitted in the root layout. */
export function organizationSchema(input?: {
  name?: string;
  url?: string;
  description?: string;
  email?: string;
  founderName?: string;
  founderUrl?: string;
  sameAs?: string[];
}) {
  const {
    name = SITE_CONFIG.name,
    url = SITE_CONFIG.url,
    description = "Independent, unofficial information resource about South African social grants.",
    email = AUTHOR_CONFIG.email,
    founderName = AUTHOR_CONFIG.name,
    founderUrl = AUTHOR_CONFIG.url,
    sameAs = AUTHOR_CONFIG.sameAs,
  } = input ?? {};
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    url,
    description,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_CONFIG.url}/logo.png`,
    },
    ...(email ? { email } : {}),
    founder: {
      "@type": "Person",
      name: founderName,
      url: founderUrl,
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function governmentServiceSchema(name: string, description: string, phone: string, url: string, areaServed: string, serviceType: string) {
  return {
    "@context": "https://schema.org",
    "@type": "GovernmentService",
    name,
    description,
    telephone: phone,
    url,
    areaServed: { "@type": "Country", name: areaServed },
    serviceType,
  };
}

export interface Breadcrumb {
  name: string;
  slug: string;
}

export function articleSchema(title: string, description: string, slug: string, author: string, datePublished: string, dateModified?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      "@type": "Person",
      name: author,
      url: `${SITE_CONFIG.url}/authors`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.url}/logo.png`,
      },
    },
    mainEntityOfPage: `${SITE_CONFIG.url}${slug}`,
  };
}

export function faqPageSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export function breadcrumbSchema(items: Breadcrumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.slug}`,
    })),
  };
}

export function howToSchema(name: string, description: string, steps: { title: string; text: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.text,
    })),
  };
}

export function definedTermSchema(term: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term,
    description,
    inDefinedTermSet: `${SITE_CONFIG.url}/glossary`,
  };
}

export function governmentOfficeSchema(name: string, address: string, town: string, province: string, code: string, phone: string, hours: string, lat?: number, lng?: number) {
  const geo = lat && lng ? { geo: { "@type": "GeoCoordinates", latitude: lat, longitude: lng } } : {};
  return {
    "@context": "https://schema.org",
    "@type": "GovernmentOffice",
    name,
    address: {
      "@type": "PostalAddress",
      streetAddress: address,
      addressLocality: town,
      addressRegion: province,
      postalCode: code,
      addressCountry: "ZA",
    },
    telephone: phone,
    openingHours: hours,
    ...geo,
  };
}

export function paymentScheduleSchema(
  schedule: {
    label: string;
    grant: string;
    date: string; // ISO date or TBC
    status: "confirmed" | "projected" | string;
    sourceURL?: string;
    pageURL?: string;
  }[]
) {
  // Only emit an Event when the date is a real ISO 8601 date. Placeholder
  // values ("TBA" for an unannounced SRD date, "TBC" for an unconfirmed fourth
  // payment day) are not dates and must never reach Event.startDate, or Google
  // Search reports "Date/time not in ISO 8601 format in field startDate".
  const events = schedule
    .filter((s) => !!s.date && /^\d{4}-\d{2}-\d{2}/.test(s.date))
    .map((s) => ({
      "@type": "Event",
      name: `${s.grant} — ${s.label} Payment Date`,
      description: `Scheduled payment of the ${s.grant} to SASSA beneficiaries for ${s.label}.`,
      startDate: s.date,
      endDate: s.date,
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: s.status === "confirmed" ? "https://schema.org/EventScheduled" : "https://schema.org/EventPostponed",
      location: {
        "@type": "Place",
        name: "SASSA / Postbank payment channel",
        address: {
          "@type": "PostalAddress",
          addressCountry: "ZA",
        },
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "ZAR",
        availability: "https://schema.org/InStock",
      },
      performer: {
        "@type": "Organization",
        name: "SASSA",
        url: "https://www.sassa.gov.za",
      },
      organizer: {
        "@type": "Organization",
        name: "SASSA",
        url: "https://www.sassa.gov.za",
      },
      ...(s.pageURL ? { url: s.pageURL } : {}),
    }));
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: events.map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: e,
    })),
  };
}
