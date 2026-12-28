import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// The public address of this site. Canonical links, the sitemap, Open Graph tags and
// structured data are all built from it, so set SITE_URL before the production build.
const site = process.env.SITE_URL ?? "https://plotmyway.com";
// The app, where agencies sign in. Same default as src/content.ts.
const appUrl = process.env.PUBLIC_APP_URL ?? "https://app.plotmyway.com";

export default defineConfig({
  site,
  trailingSlash: "never",
  build: { format: "file" },
  // Scripts stay in their own files: the Content-Security-Policy in src/layouts/Base.astro blocks inline ones.
  vite: { build: { assetsInlineLimit: 0 } },
  // plotmyway.com/login (and /signin) send people to the app's sign-in page.
  redirects: { "/login": `${appUrl}/login`, "/signin": `${appUrl}/login` },
  integrations: [sitemap({ filter: (page) => !/\/(login|signin)$/.test(page) })],
});
