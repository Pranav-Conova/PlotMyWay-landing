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
   "Sign in" goes to `$PUBLIC_APP_URL/login` (so does `/login` on this site) and "Get started"
   to `$PUBLIC_APP_URL/signup`.
3. `PUBLIC_CONTACT_EMAIL` is where "Talk to us" goes. The default is in `src/content.ts`.
4. Deploy on Render: New -> Blueprint -> this repo (`render.yaml`). Point the domain's DNS
   at the service, then submit `/sitemap-index.xml` in Google Search Console and Bing
   Webmaster Tools.

## Where things are

| Path | What it is |
|---|---|
| `src/content.ts` | Every claim, price, step, feature, research finding and FAQ. The pages, the JSON-LD and `llms.txt` all read from it. |
| `src/pages/index.astro`, `src/pages/pricing.astro` | The home page and `/pricing`. |
| `src/schema.ts` | `SoftwareApplication` (with the plan prices) and `FAQPage` structured data for both pages. |
| `src/components/Shot.astro` | A real app screen from `public/img/app`, in a window or phone frame. |
| `src/layouts/Base.astro` | `<head>`: meta, canonical, Open Graph, Twitter card, Organization and WebSite schema. |
| `src/pages/robots.txt.ts` | Allows all crawlers, including named AI crawlers, and points to the sitemap. |
| `src/pages/llms.txt.ts` | Plain-text summary for AI assistants, generated from `content.ts`. |
| `src/styles/global.css` | Base styles in the app's colours: green-black ink, cool grey, violet `#5b4bd5` for actions. Square corners. |
| `src/styles/product.css` | App screens, product tour and pricing. |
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

- Describe only what the product does today. No customer counts or testimonials until
  they are real.
- Prices live in `PLANS` in `src/content.ts` and nowhere else.
- App screens are captures of the real app with a made-up agency, "Coral & Palm Holidays".
  Retake them when the app's look changes.
- Research figures describe how people decide, never results measured in PlotMyWay, and
  always carry their source.
- Travel photos are from Unsplash under the Unsplash License. Extra photos inside the app
  screens are CC0 or public domain, found through Openverse.
