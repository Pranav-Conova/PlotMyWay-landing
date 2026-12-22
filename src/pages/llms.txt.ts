import type { APIRoute } from "astro";
import { AUDIENCES, FAQS, FEATURES, INSIGHTS, OWN_APP, PERIOD, PLANS, PRICING_FAQS, SITE, STEPS, TRIAL, contactEmail, signInUrl, signUpUrl } from "../content";

// A plain-text summary for AI assistants (https://llmstxt.org), built from the same
// content as the page so the two never disagree.
export const GET: APIRoute = ({ site }) => {
  const home = new URL("/", site).href;
  const faqs = [...FAQS, ...PRICING_FAQS.filter((f) => !FAQS.includes(f))];
  const text = `# ${SITE.name}

> ${SITE.description}

${SITE.name} is a web application. Travel agencies sign in at ${signInUrl}. Their customers need no app and no account: they open the itinerary link in any browser.

## Who it is for

${AUDIENCES.map((a) => `- ${a.title}: ${a.body}`).join("\n")}

## How it works

${STEPS.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join("\n")}

## Pricing

${PLANS.map((p) => `- ${p.name} (${p.users}): ${p.price === null ? "price agreed with the agency" : `US$${p.price} per ${PERIOD}`}. ${p.body}`).join("\n")}
- Free trial: ${TRIAL.note}
- Own application: ${OWN_APP.body}

## Features

${FEATURES.map((f) => `- ${f.title}: ${f.body}`).join("\n")}

## Customer page design, and the research behind it

${INSIGHTS.map((i) => `- ${i.label}. ${i.finding} In ${SITE.name}: ${i.inProduct} (Source: ${i.source.name}, ${i.source.url})`).join("\n")}

These figures come from published studies of human decision-making, not from measurements of ${SITE.name}.

## Frequently asked questions

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Links

- [Home](${home})
- [Pricing](${new URL("/pricing", site).href})
- [Get started](${signUpUrl})
- [Sign in](${signInUrl})
- Contact: ${contactEmail}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
