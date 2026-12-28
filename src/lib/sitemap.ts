import { ORIGIN } from "../site/content";
import { PAGES } from "../site/pages";

export const loader = () => {
  const urls = PAGES.map((p) => `<url><loc>${new URL(p.path, ORIGIN).href}</loc></url>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
