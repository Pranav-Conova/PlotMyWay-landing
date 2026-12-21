// Renders the social share image (public/og.png) and the square logo (public/logo.png).
// Uses a local Chrome or Edge in headless mode for the text, and sharp for the logo.
// Run with: npm run og
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const browsers = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const browser = browsers.find((p) => existsSync(p));
if (!browser) throw new Error("No Chrome or Edge found. Set CHROME_PATH.");

execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--allow-file-access-from-files",
  "--virtual-time-budget=3000",
  "--window-size=1200,630",
  `--screenshot=${root}public/og.png`,
  pathToFileURL(`${root}scripts/og.html`).href,
]);

await sharp(`${root}public/favicon.svg`, { density: 1200 }).resize(512, 512).png().toFile(`${root}public/logo.png`);
console.log("Wrote public/og.png and public/logo.png");
