import { ORIGIN } from "../content";

// Search engines and AI assistants are all welcome to read and cite this site. The AI
// crawlers are named so it is plain they are allowed, not merely forgotten.
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

export const loader = () => {
  const lines = [
    "User-agent: *",
    "Allow: /",
    "",
    ...AI_BOTS.flatMap((bot) => [`User-agent: ${bot}`, "Allow: /", ""]),
    `Sitemap: ${new URL("/sitemap-index.xml", ORIGIN).href}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
