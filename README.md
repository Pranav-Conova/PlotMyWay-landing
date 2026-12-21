# PlotMyWay landing page

The public marketing site for PlotMyWay, itinerary software for travel agencies, tour
operators and DMCs. Static pages built with [Astro](https://astro.build): no client
framework, one small script for scroll reveals.

## Run it

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/
```

## Before going live

1. `SITE_URL` is the site's address (see `.env.example`). Canonical links, the sitemap,
   `robots.txt`, Open Graph tags and structured data are all built from it. The default
   is `https://plotmyway.com`; `render.yaml` sets the same value.
2. Set `PUBLIC_APP_URL` if the app moves off `app.plotmyway.com`.
   "Sign in" and "Get started" go to `$PUBLIC_APP_URL/login`, and so does `/login` on this site.
3. Deploy on Render: New -> Blueprint -> this repo (`render.yaml`). Point the domain's DNS
   at the service, then submit `/sitemap-index.xml` in Google Search Console and Bing
   Webmaster Tools.

## Where things are

| Path | What it is |
|---|---|
| `src/content.ts` | Every claim, step, feature, research finding and FAQ. The page, the JSON-LD and `llms.txt` all read from it. |
| `src/pages/index.astro` | The page. |
| `src/layouts/Base.astro` | `<head>`: meta, canonical, Open Graph, Twitter card, Organization and WebSite schema. |
| `src/pages/robots.txt.ts` | Allows all crawlers, including named AI crawlers, and points to the sitemap. |
| `src/pages/llms.txt.ts` | Plain-text summary for AI assistants, generated from `content.ts`. |
| `src/styles/global.css` | All styles. Square corners, near-black, warm paper, lime for actions, lavender for routes. |
| `scripts/og.mjs` | Re-renders `public/og.png` (1200×630) and `public/logo.png`: `npm run og`. Needs Chrome or Edge. |

## Search, answer engines and AI assistants

- **SEO:** one `<h1>`, a heading per section, descriptive title and description, canonical
  URL, sitemap, Open Graph image, fast static HTML, images sized and lazy-loaded below the fold.
- **AEO (answer engines):** a quotable "What is PlotMyWay?" definition near the top, and a
  FAQ whose answers lead with the answer in the first sentence. Marked up as `FAQPage`
  and `HowTo` JSON-LD.
- **GEO (generative engines):** `SoftwareApplication` schema, `/llms.txt`, AI crawlers
  allowed by name in `robots.txt`, and research figures with linked sources, so assistants
  can cite them.

## Content rules

- Describe only what the product does today. No prices, customer counts or testimonials
  until they are real.
- Research figures describe how people decide, never results measured in PlotMyWay, and
  always carry their source.
- Travel photos are from Unsplash under the Unsplash License.
