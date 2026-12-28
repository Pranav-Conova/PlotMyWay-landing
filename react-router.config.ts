import type { Config } from "@react-router/dev/config";
import { PAGES } from "./src/site/pages";

export default {
  appDirectory: "src",
  buildDirectory: ".build", // scripts/finish-build.mjs makes dist/ from it
  // Every page is written as full HTML when the site is built, and only those files are
  // published: no server runs. (`ssr: false` would demand React's scripts on every page.)
  ssr: true,
  prerender: [...PAGES.map((p) => p.path), "/404", "/llms.txt", "/robots.txt", "/sitemap-index.xml", "/sitemap-0.xml"],
} satisfies Config;
