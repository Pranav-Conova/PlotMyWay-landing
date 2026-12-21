import type { APIRoute } from "astro";
import { FAQS, FEATURES, INSIGHTS, SITE, STEPS, AUDIENCES, signInUrl } from "../content";

// A plain-text summary for AI assistants (https://llmstxt.org), built from the same
// content as the page so the two never disagree.
export const GET: APIRoute = ({ site }) => {
  const home = new URL("/", site).href;
  const text = `# ${SITE.name}

> ${SITE.description}

${SITE.name} is a web application. Travel agencies sign in at ${signInUrl}. Their customers need no app and no account: they open the itinerary link in any browser.

## Who it is for

${AUDIENCES.map((a) => `- ${a.title}: ${a.body}`).join("\n")}

## How it works

${STEPS.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join("\n")}

## Features

${FEATURES.map((f) => `- ${f.title}: ${f.body}`).join("\n")}

## Customer page design, and the research behind it

${INSIGHTS.map((i) => `- ${i.label}. ${i.finding} In ${SITE.name}: ${i.inProduct} (Source: ${i.source.name}, ${i.source.url})`).join("\n")}

These figures come from published studies of human decision-making, not from measurements of ${SITE.name}.

## Frequently asked questions

${FAQS.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Links

- [Home](${home})
- [Sign in or get started](${signInUrl})
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
