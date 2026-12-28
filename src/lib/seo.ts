import type { MetaDescriptor } from "react-router";
import { CONTACT, ORIGIN, SHARE, SITE, type Share } from "../site/content";

interface Page {
  title: string;
  description: string;
  /** The page's address on this site, e.g. "/faq". */
  path: string;
  /** Structured data for this page, added after the site-wide Organization and WebSite. */
  schema?: Record<string, unknown>[];
  /** The preview when someone shares this page. */
  share?: Share;
  noindex?: boolean;
}

const siteSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${ORIGIN}/#org`,
    name: SITE.name,
    url: ORIGIN,
    logo: `${ORIGIN}/logo-wordmark.png`,
    description: SITE.description,
    contactPoint: { "@type": "ContactPoint", contactType: "sales", email: CONTACT.email, telephone: CONTACT.phone, url: `${ORIGIN}/contact` },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${ORIGIN}/#website`,
    name: SITE.name,
    url: ORIGIN,
    inLanguage: "en-IN",
    publisher: { "@id": `${ORIGIN}/#org` },
  },
];

/** Everything about a page that search engines and link previews read. For a page's `meta`. */
export function seo({ title, description, path, schema = [], share = SHARE.home, noindex = false }: Page): MetaDescriptor[] {
  const canonical = new URL(path, ORIGIN).href;
  const image = new URL(share.image, ORIGIN).href;
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: canonical },
    { name: "robots", content: noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1" },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE.name },
    { property: "og:locale", content: SITE.locale },
    { property: "og:title", content: title },
    { property: "og:description", content: share.text },
    { property: "og:url", content: canonical },
    { property: "og:image", content: image },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: share.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: share.text },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: share.alt },
    ...[...siteSchema, ...schema].map((data) => ({ "script:ld+json": data })),
  ];
}
