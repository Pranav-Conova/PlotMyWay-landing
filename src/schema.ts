/* Structured data shared by the pages, built from content.ts. */
import { CURRENCY, FEATURES, PLANS, SITE, type Faq } from "./content";

export const softwareSchema = (origin: string) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${origin}/#app`,
  name: SITE.name,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Travel itinerary software",
  operatingSystem: "Web browser",
  url: `${origin}/`,
  description: SITE.description,
  publisher: { "@id": `${origin}/#org` },
  audience: { "@type": "BusinessAudience", audienceType: "Travel agencies, tour operators, DMCs" },
  featureList: FEATURES.map((f) => f.title),
  screenshot: `${origin}/img/app/map-1600.webp`,
  // Only the plans with a published price. The Agency plan is agreed with each agency.
  offers: PLANS.filter((p) => p.price !== null).map((p) => ({
    "@type": "Offer",
    name: `${p.name}, ${p.users}`,
    description: p.body,
    url: `${origin}/pricing`,
    price: p.price,
    priceCurrency: CURRENCY,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: p.price,
      priceCurrency: CURRENCY,
      unitCode: "MON",
      billingIncrement: 1,
    },
  })),
});

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const breadcrumbSchema = (origin: string, name: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
    { "@type": "ListItem", position: 2, name, item: `${origin}${path}` },
  ],
});
