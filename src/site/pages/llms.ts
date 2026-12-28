import { AUDIENCES, CONTACT, FAQS, FEATURES, OWN_APP, PERIOD, PLANS, PRICING_FAQS, ORIGIN, SITE, STEPS, TRIAL, signInUrl, signUpUrl } from "../content";
import { GUIDES } from "../guides";

// A plain-text summary for AI assistants (https://llmstxt.org), built from the same
// content as the page so the two never disagree.
export const loader = () => {
  const home = new URL("/", ORIGIN).href;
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

## Frequently asked questions

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Contact

- Name: ${CONTACT.person}
- Email: ${CONTACT.email}
- Phone and WhatsApp: ${CONTACT.phone}
- Based in: ${CONTACT.place}

## Links

- [Home](${home})
- [Product](${new URL("/product", ORIGIN).href})
- [Pricing](${new URL("/pricing", ORIGIN).href})
- [FAQ](${new URL("/faq", ORIGIN).href})
- [Contact](${new URL("/contact", ORIGIN).href})
${GUIDES.map((g) => `- [${g.label}](${new URL(`/${g.slug}`, ORIGIN).href})`).join("\n")}
- [Privacy policy](${new URL("/privacy", ORIGIN).href})
- [Get started](${signUpUrl})
- [Sign in](${signInUrl})
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
