// Renders the picture each page shows when shared (public/og/*.jpg), the square icons
// (public/logo.png, public/icon-192.png) and the wordmark for structured data.
// Uses a local Chrome or Edge in headless mode for the text, and sharp for the logo.
// Run with: npm run og
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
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

mkdirSync(`${root}public/og`, { recursive: true });
const shot = join(tmpdir(), `plotmyway-og-${process.pid}.png`);
for (const page of ["home", "product", "pricing", "contact"]) {
  execFileSync(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--allow-file-access-from-files",
      "--virtual-time-budget=3000",
      "--window-size=1200,630",
      `--screenshot=${shot}`,
      `${pathToFileURL(`${root}scripts/og.html`).href}#${page}`,
    ],
    { stdio: "ignore" },
  );
  // JPEG, well under 300 KB: WhatsApp may skip the picture of a heavier file.
  await sharp(shot).jpeg({ quality: 86, chromaSubsampling: "4:4:4", mozjpeg: true }).toFile(`${root}public/og/${page}.jpg`);
}
rmSync(shot, { force: true });

await sharp(`${root}public/favicon.svg`, { density: 1200 }).resize(192, 192).flatten({ background: "#fff" }).png().toFile(`${root}public/icon-192.png`);
await sharp(`${root}public/favicon.svg`, { density: 1200 }).resize(512, 512).flatten({ background: "#fff" }).png().toFile(`${root}public/logo.png`);
await sharp(`${root}public/logo.svg`, { density: 72 })
  .resize({ width: 1080 })
  .extend({ top: 160, bottom: 160, left: 60, right: 60, background: "#fff" })
  .flatten({ background: "#fff" })
  .png()
  .toFile(`${root}public/logo-wordmark.png`);
console.log("Wrote public/og/*.jpg, the icons and the wordmark");
