import { GUIDES } from "./guides";

/** This site's pages: address and file in src/site/pages. For the routes and the sitemap. Each
 * also needs a rule in render.yaml (the build checks). */
export const PAGES: { path: string; file: string }[] = [
  { path: "/", file: "home" },
  { path: "/about", file: "about" },
  { path: "/contact", file: "contact" },
  { path: "/faq", file: "faq" },
  { path: "/pricing", file: "pricing" },
  { path: "/privacy", file: "privacy" },
  { path: "/product", file: "product" },
  ...GUIDES.map((g) => ({ path: `/${g.slug}`, file: "guide" })),
];
