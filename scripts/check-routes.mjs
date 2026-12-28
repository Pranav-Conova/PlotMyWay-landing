// Runs after every build. render.yaml sends /<anything> to the app as a trip's share link, so
// each page of this site needs its own rule before that one, or it would open as a trip.
import { readdirSync, readFileSync } from "node:fs";
import { parse } from "yaml";

const { routes } = parse(readFileSync("render.yaml", "utf8")).services[0];
const shareLink = routes.findIndex((r) => r.source === "/:code");
const before = new Set(routes.slice(0, shareLink).map((r) => r.source));
const missing = readdirSync("dist", { recursive: true })
  .map((file) => `/${file.replaceAll("\\", "/")}`)
  .filter((file) => file.endsWith(".html") && file !== "/index.html" && file !== "/404.html")
  .map((file) => file.replace(/\.html$/, ""))
  .filter((page) => !before.has(page));

if (shareLink === -1 || missing.length) {
  console.error(
    shareLink === -1
      ? "render.yaml has no /:code rule."
      : `Add a rewrite to render.yaml, before /:code, for: ${missing.join(", ")}`,
  );
  process.exit(1);
}
console.log("render.yaml covers every page.");
