# PlotMyWay landing page

The public marketing site for PlotMyWay, itinerary software for travel agencies, tour
operators and DMCs. Built with React and [React Router](https://reactrouter.com),
the same as the app. Every page is written as full HTML when the site is built, so the
published pages need no React in the browser: only one small script, for scroll reveals.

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
3. `PUBLIC_CONTACT_EMAIL` is where "Talk to us" goes. The default is in `src/site/content.ts`.
4. Deploy on Render: New -> Blueprint -> this repo (`render.yaml`). Point the domain's DNS
   at the service, then submit `/sitemap-index.xml` in Google Search Console and Bing
   Webmaster Tools.

## Where things are

| Path | What it is |
|---|---|
| `src/site/content.ts` | Every claim, price, feature, FAQ and contact detail. The pages, the JSON-LD and `llms.txt` all read from it. |
| `src/site/pages.ts` | The list of pages, for the routes and the sitemap. A new page also needs a rule in `render.yaml`. |
| `src/site/pages/*.tsx` | The pages. |
| `src/site/schema.ts` | `SoftwareApplication` (with the plan prices) and `FAQPage` structured data for the pages. |
| `src/components/Shot.tsx` | A real app screen from `public/img/app`, in a window or phone frame. |
| `src/root.tsx` | The HTML around every page: fonts, styles, security policy. |
| `src/lib/seo.ts` | Title, canonical, Open Graph, Twitter card, Organization and WebSite schema. |
| `scripts/finish-build.mjs` | Makes `dist/` from React Router's output, with a page as `faq.html`. |
| `src/site/pages/robots.ts` | Allows all crawlers, including named AI crawlers, and points to the sitemap. |
| `src/site/pages/llms.ts` | Plain-text summary for AI assistants, generated from `content.ts`. |
| `src/styles/global.css` | Base styles in the app's colours: green-black ink, cool grey, violet `#5b4bd5` for actions. Square corners. |
| `src/styles/product.css` | App screens, product tour and pricing. |
| `scripts/og.mjs` | Re-renders the share pictures `public/og/*.jpg` (1200×630), the icons and the wordmark: `npm run og`. Needs Chrome or Edge. |

## A site for another agency

`src/site/` holds everything about PlotMyWay itself: its pages, words, prices, logo, header
and footer. The rest is the same for any site. To make an agency's site, copy this repo and
replace `src/site/`, `public/` and the names and addresses in `render.yaml`. Keep the
`/trip/:code`, `/:code`, `/assets/*` and `/api/public/*` rules: they open the agency's trips from the app.

## Search, answer engines and AI assistants

- **SEO:** one `<h1>`, a heading per section, descriptive title and description, canonical
  URL, sitemap, Open Graph image, fast static HTML, images sized and lazy-loaded below the fold.
- **AEO (answer engines):** the first sentence on the home page says what PlotMyWay is, and
  `/faq` and `/pricing` answer each question in the first sentence, marked up as `FAQPage`.
- **GEO (generative engines):** `SoftwareApplication` schema with prices, contact details in
  the `Organization` schema, `/llms.txt`, and AI crawlers allowed by name in `robots.txt`.

## Content rules

- Describe only what the product does today. No customer counts or testimonials until
  they are real.
- Prices live in `PLANS` in `src/site/content.ts` and nowhere else.
- App screens are captures of the real app with a made-up agency, "Coral & Palm Holidays".
  Retake them when the app's look changes.
- Contact details live in `CONTACT` in `src/site/content.ts`. Keep them the same as pranavt.com.
- Travel photos are from Unsplash under the Unsplash License. Extra photos inside the app
  screens are CC0 or public domain, found through Openverse.
