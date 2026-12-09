import React from 'react';
import type { Metadata } from "next";
import ContactContent from './ContactContent';
import { buildMetadata } from "../../lib/seo";
import JsonLd from "../../components/JsonLd";
import { breadcrumbSchema } from "../../lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description: "Get in touch with Lucky Cungwa, founder and editor of SASSA Help Hub, for inquiries, feedback, or content suggestions about social grants in South Africa.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", slug: "/" },
        { name: "Contact", slug: "/contact" },
      ])} />
      <ContactContent />
    </>
  );
}
