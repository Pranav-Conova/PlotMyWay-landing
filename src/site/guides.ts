/*
 * One page per search a travel business makes, served at /<slug> (src/site/pages/guide.tsx).
 * Same rule as content.ts: describe only what the product does today.
 */
import type { Faq } from "./content";

export type Guide = {
  slug: string;
  /** The link text in the footer and llms.txt. */
  label: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  shot: { name: string; alt: string; w: number; h: number };
  sections: { title: string; body: string }[];
  faqs: Faq[];
};

export const GUIDES: Guide[] = [
  {
    slug: "itinerary-maker-for-travel-agents",
    label: "Itinerary maker for travel agents",
    title: "Itinerary maker for travel agents in India | PlotMyWay",
    description:
      "An itinerary maker for travel agents: plan each day on a map, offer hotel choices, and send one link on WhatsApp or a PDF. 7-day free trial.",
    h1: "Itinerary maker for travel agents.",
    lede: "Build a client's trip day by day on a map, then send it as one link or a PDF. A full itinerary takes 10 minutes or less.",
    shot: { name: "editor", w: 1600, h: 1000, alt: "PlotMyWay itinerary editor showing a day in Kochi with timed stops and a hotel's photos" },
    sections: [
      { title: "Plan on the map, not in a document", body: "Search for a place and drop it on the right day. The route and the travel time between stops are worked out for you, so you can see whether a day is realistic before your client does." },
      { title: "Reuse the trips you already sell", body: "Copy a past trip and change only what is new. Keep your hotels, activities, restaurants and transfers in one library and drop them into any itinerary." },
      { title: "Send it the way your client reads it", body: "Paste the link into WhatsApp or email. It opens on any phone with no app and no sign-up, and the same trip prints to a PDF." },
    ],
    faqs: [
      { q: "Can I make an itinerary as a PDF?", a: "Yes. Every PlotMyWay itinerary can be downloaded as a PDF as well as shared as a link." },
      { q: "Is this itinerary maker free?", a: "PlotMyWay has a 7-day free trial with no credit card needed. After that it is a paid plan, priced by the size of your team." },
    ],
  },
  {
    slug: "travel-quotation-software",
    label: "Travel quotation software",
    title: "Travel quotation software for travel agents | PlotMyWay",
    description:
      "Travel quotation software for agencies: turn an itinerary or enquiry into a quote with line items and a payment schedule, sent as a link or PDF.",
    h1: "Travel quotation software for agencies.",
    lede: "Turn an enquiry or an itinerary into a quotation your customer can accept online, without retyping the trip.",
    shot: { name: "quote", w: 1600, h: 1636, alt: "A PlotMyWay quotation for a Kerala trip as the customer sees it, with prices and an Accept quotation button" },
    sections: [
      { title: "Start from the trip, not a blank sheet", body: "The quotation starts from the itinerary and the customer's details. Show it itemised, or as one package price." },
      { title: "Say how and when to pay", body: "Add a payment schedule and your bank details. Quotations are numbered your way and carry your agency's logo." },
      { title: "See the answer", body: "Send the quotation as a link or a PDF. The customer can accept or decline it from the link." },
    ],
    faqs: [
      { q: "Can the customer accept a quotation online?", a: "Yes. The customer opens the quotation from a link and can accept or decline it there, with no account." },
      { q: "Where do the customer's hotel choices go?", a: "They arrive as an enquiry with the customer's name and number, ready to turn into a quotation." },
    ],
  },
  {
    slug: "itinerary-software-for-dmcs",
    label: "Itinerary software for DMCs",
    title: "Itinerary software for DMCs | PlotMyWay",
    description:
      "Itinerary software for destination management companies: day-by-day plans with options and prices, group departures, and quotations in one place.",
    h1: "Itinerary software for DMCs.",
    lede: "Send partner agencies a clear day-by-day plan with every option and price laid out.",
    shot: { name: "map", w: 1600, h: 1000, alt: "PlotMyWay map editor showing day two of a Kerala trip with the drive to Munnar and travel times between stops" },
    sections: [
      { title: "Your services in one library", body: "Save your hotels, activities, restaurants and transfers once, then drop them into any trip your team builds." },
      { title: "Packages and group departures", body: "Price by traveller and list flights, inclusions, payment and cancellation terms. Group tours list their departures, and customers pick a date." },
      { title: "One workspace for the team", body: "Owners, admins and agents work on the same itineraries, enquiries and quotations, and each enquiry can be assigned to an agent." },
    ],
    faqs: [
      { q: "Can I offer more than one hotel for a stop?", a: "Yes. Add two or three options to a stop, each with its own photos, price and room types, and mark one as Recommended." },
      { q: "Does it work for itineraries in other languages?", a: "Each itinerary has a language setting, and the customer's page writes dates and numbers the way that language does." },
    ],
  },
];
