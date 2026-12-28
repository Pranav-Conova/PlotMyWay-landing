import { reactRouter } from "@react-router/dev/vite";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  // The public address of this site. Canonical links, the sitemap, Open Graph tags and
  // structured data are all built from it.
  const site = (loadEnv(mode, process.cwd(), "").SITE_URL || "https://plotmyway.com").replace(/\/+$/, "");
  return {
    plugins: [reactRouter()],
    envPrefix: "PUBLIC_",
    define: { "import.meta.env.SITE_URL": JSON.stringify(site) },
    // Not /assets: render.yaml passes that on to the app, for the trips that open at /<code>.
    build: { assetsDir: "_site", assetsInlineLimit: 0 },
  };
});
