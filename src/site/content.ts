/*
 * Everything the page says, in one place. The page, the structured data (JSON-LD) and
 * llms.txt all read from here, so a change to a question or a fact shows up everywhere.
 *
 * Rule for this file: describe only what the product does today.
 */

export const SITE = {
  name: "PlotMyWay",
  tagline: "Itinerary software for travel agencies",
  description:
    "PlotMyWay is itinerary software for travel agencies, tour operators and DMCs. Build a day-by-day trip on a map in 10 minutes or less, send it as one link or a PDF, and handle the enquiry and the quotation in the same place.",
  appUrl: import.meta.env.PUBLIC_APP_URL ?? "https://app.plotmyway.com",
  locale: "en_IN",
};

/** This site's address, without a slash at the end. Set by SITE_URL (vite.config.ts). */
export const ORIGIN: string = import.meta.env.SITE_URL;

export const signInUrl = `${SITE.appUrl}/login`;
// "Get started": the app's sign-up wording of the same page.
export const signUpUrl = `${SITE.appUrl}/signup`;

/* The site's pages, for the header and the footer. */
export const NAV = [
  { href: "/product", label: "Product" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

/* What a shared link shows in WhatsApp, LinkedIn and the like. WhatsApp fits about 80
   characters of text. The images come from scripts/og.mjs (npm run og). */
export type Share = { image: string; alt: string; text: string };
export const SHARE = {
  home: {
    image: "/og/home.jpg",
    alt: "PlotMyWay: a full trip itinerary in 10 minutes, with the map editor on screen",
    text: "Plan the trip on a map, send one link, get the customer's picks. 7-day free trial.",
  },
  product: {
    image: "/og/product.jpg",
    alt: "PlotMyWay: itinerary, enquiry and quote in one place, with the itinerary editor on screen",
    text: "See the itinerary builder, the customer's page, enquiries and quotations.",
  },
  pricing: {
    image: "/og/pricing.jpg",
    alt: "PlotMyWay: simple pricing with a 7-day free trial",
    text: "Plans by team size. 7-day free trial, no credit card needed.",
  },
  contact: {
    image: "/og/contact.jpg",
    alt: "Talk to PlotMyWay about your agency",
    text: "Agency pricing, setup or your own application. Email, call or WhatsApp us.",
  },
} satisfies Record<string, Share>;

/* How to reach us. The same details as pranavt.com. */
const email: string = import.meta.env.PUBLIC_CONTACT_EMAIL || "pranavt108@gmail.com";
export const CONTACT = {
  person: "Pranav T",
  email,
  emailUrl: `mailto:${email}?subject=${encodeURIComponent("PlotMyWay for our agency")}`,
  phone: "+91 62389 92425",
  phoneUrl: "tel:+916238992425",
  whatsappUrl: `https://wa.me/916238992425?text=${encodeURIComponent("Hi, I'd like to know more about PlotMyWay.")}`,
  place: "Kozhikode, Kerala, India",
  website: "https://www.pranavt.com/",
  profiles: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/me-pranav/" },
    { name: "Instagram", url: "https://www.instagram.com/pranav.t__" },
    { name: "X", url: "https://x.com/Susumo_conova" },
    { name: "GitHub", url: "https://github.com/Pranav-Conova" },
  ],
};
export const contactLabel = "Talk to us";

export const TRIAL = {
  cta: "Start free trial",
  short: "7-day free trial",
  note: "7-day free trial. No credit card needed.",
};

export type Faq = { q: string; a: string };

/* Prices, in one place: the cards, the structured data, the FAQs and llms.txt read these. */
export const CURRENCY = "USD";
export const PERIOD = "month";

export type Plan = {
  name: string;
  /** null: agreed with the agency. */
  price: number | null;
  users: string;
  body: string;
  points: string[];
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    name: "Solo",
    price: 15,
    users: "1 user",
    body: "For the independent travel planner who does it all.",
    points: ["Itineraries as a link and a PDF", "Enquiries and quotations", "Every customer page design", "Your own library of services"],
  },
  {
    name: "Team",
    price: 60,
    users: "Up to 5 users",
    body: "For a small agency that shares trips, leads and quotes.",
    points: ["Everything in Solo, for 5 people", "One shared workspace", "Enquiries assigned to an agent", "Owner, admin and agent roles"],
    featured: true,
  },
  {
    name: "Agency",
    price: null,
    users: "More than 5 users",
    body: "For a full agency. Tell us your team size and we agree a price.",
    points: ["Everything in Team", "A price for your team size", "Subscription or one-time payment", "The option of your own application"],
  },
];

export const OWN_APP = {
  title: "Prefer to own it? Get your own application.",
  body: "Instead of a subscription, your agency can have its own PlotMyWay application for a one-time payment. We agree the scope and the price with you first.",
};

const cost = (p: Plan) => `$${p.price} per ${PERIOD}`;

export const PRICING_FAQS: Faq[] = [
  {
    q: "How much does PlotMyWay cost?",
    a: `PlotMyWay costs ${cost(PLANS[0])} for one user and ${cost(PLANS[1])} for an agency team of up to 5 users. For a larger agency, the price is agreed with you. An agency can also get its own application for a one-time payment.`,
  },
  {
    q: "Is there a free trial?",
    a: "Yes. PlotMyWay has a 7-day free trial, and you don't need a credit card to start. The trial covers your whole agency and begins when you create it.",
  },
  {
    q: "Can I pay once instead of subscribing?",
    a: "Yes. Your agency can get its own PlotMyWay application for a one-time payment instead of a subscription. The scope and the price are agreed with you before any work starts.",
  },
  {
    q: "What if my agency has more than 5 people?",
    a: "Choose the Agency plan. Tell us how many people will use PlotMyWay and we agree a price for your team, as a subscription or a one-time payment.",
  },
  {
    q: "Do my customers pay or need an account?",
    a: "No. Only your team needs a plan. Customers open their itinerary and quotation from a link, with no account, no app and nothing to pay to PlotMyWay.",
  },
];

/* Answer first, in the first sentence, so a search answer box or an AI assistant can quote it. */
export const FAQS: Faq[] = [
  {
    q: "What is PlotMyWay?",
    a: "PlotMyWay is itinerary software for travel agencies, tour operators and destination management companies (DMCs). Agents build a day-by-day trip on a map, then send it to the customer as one link or a PDF. The customer can choose between the hotel or activity options the agent offered and send those choices back as an enquiry.",
  },
  {
    q: "How long does it take to make an itinerary in PlotMyWay?",
    a: "10 minutes or less. You search for places, drop them into days on the map, add the hotel choices and share the link. Copying a past trip or using your saved services makes it quicker still.",
  },
  PRICING_FAQS[0],
  PRICING_FAQS[1],
  PRICING_FAQS[2],
  {
    q: "Who is PlotMyWay for?",
    a: "PlotMyWay is for travel businesses that plan trips for customers: retail travel agencies, tour operators, DMCs and independent travel designers. It suits teams that sell tailor-made trips and send several versions before a customer says yes.",
  },
  {
    q: "How do I send a travel itinerary to a customer on WhatsApp?",
    a: "Copy the itinerary's share link in PlotMyWay and paste it into the WhatsApp chat. The link opens in the phone's browser with the full trip, photos and map, and the customer does not need an app or an account. You can also download the same itinerary as a PDF.",
  },
  {
    q: "Can customers choose between hotels or activities?",
    a: "Yes. For any stop you can add two or three options, each with its own photos, price and room types, and mark one as Recommended. The customer taps the option they prefer, and their choices are sent to you with their name and phone number as an enquiry.",
  },
  {
    q: "Does the customer need to install an app or sign up?",
    a: "No. The itinerary is a web page. It opens from a link on any phone, tablet or computer, with nothing to install and no account to create.",
  },
  {
    q: "Can I add my agency's logo and contact details?",
    a: "Yes. Your agency name and contact details appear on every itinerary and quotation your customers see, and your logo goes on your quotations and their PDFs.",
  },
  {
    q: "Can I send a quotation as well as the itinerary?",
    a: "Yes. Turn an enquiry or an itinerary into a quotation with line items, a payment schedule and your bank details, then send it as a link or a PDF. The customer can accept or decline it from the link.",
  },
  {
    q: "Can my whole team work in PlotMyWay?",
    a: "Yes. An agency account has owners, admins and agents. Everyone works on the same itineraries, enquiries, quotations and saved services, and admins manage who has access.",
  },
  {
    q: "Does PlotMyWay work in other languages?",
    a: "Each itinerary has a language setting. The customer's page writes dates and numbers the way that language does, including Hindi, Malayalam, Tamil and English (India), and reads right to left for Arabic.",
  },
  {
    q: "How is a PlotMyWay link different from a PDF itinerary made in Word or Canva?",
    a: "A PDF is a fixed file: the customer reads it, then calls or messages to change anything. A PlotMyWay link shows the route on a live map, lets the customer pick between the options you offered, and sends those picks straight to your enquiries. You can still download a PDF of the same trip when a customer asks for one.",
  },
];

export type Step = { n: string; title: string; body: string };

export const STEPS: Step[] = [
  {
    n: "01",
    title: "Capture the enquiry",
    body: "Log a lead from a call or a chat in seconds, or let it arrive on its own from an itinerary you already shared.",
  },
  {
    n: "02",
    title: "Build the trip on a map",
    body: "Search for places, drop them into days, and see the travel time between stops. Offer two or three hotels where the customer should choose.",
  },
  {
    n: "03",
    title: "Send one link",
    body: "Pick a design, then paste the link into WhatsApp or email. A matching PDF is one click away.",
  },
  {
    n: "04",
    title: "Get their picks, send the quote",
    body: "The customer's choices land in Enquiries with their name and number. Turn them into a quotation and send it the same way.",
  },
];

export type Tour = {
  id: string;
  label: string;
  title: string;
  /** One line, for the card on the home page. */
  short: string;
  body: string;
  points: string[];
  shots: { name: string; alt: string; w: number; h: number }[];
};

/* The product tour: each part of the app beside its real screen (public/img/app). */
export const TOUR: Tour[] = [
  {
    id: "itineraries",
    label: "Itinerary builder",
    title: "A full itinerary in 10 minutes, not an evening.",
    short: "Drop places on a map, day by day. Routes and travel times are worked out for you.",
    body: "Search for a place, drop it on the right day, and the route and travel time are worked out for you.",
    points: ["Drag stops between days", "Offer several hotels and rooms for a stop", "Copy a past trip and change only what's new"],
    shots: [
      {
        name: "editor",
        w: 1600,
        h: 1000,
        alt: "PlotMyWay itinerary editor showing a day in Kochi with timed stops, a private car transfer and a hotel's photos",
      },
    ],
  },
  {
    id: "choices",
    label: "Customer page",
    title: "Your customer picks. You don't rebuild the file.",
    short: "One link on their phone. They compare the stays you offered and tap the one they want.",
    body: "They open the link on their phone, compare the stays you offered with photos and prices, and tap the one they want.",
    points: ["No app and no sign-up for the customer", "Your recommendation is marked", "Their choices come back as an enquiry"],
    shots: [
      { name: "pick", w: 780, h: 1688, alt: "Customer's phone showing two rooms at a heritage hotel, with the Courtyard Room picked at 7,800 rupees per night" },
      { name: "journey-phone", w: 780, h: 1688, alt: "Customer's phone showing a tea garden walk in Munnar as a photo card on the trip's map" },
    ],
  },
  {
    id: "enquiries",
    label: "Enquiry handling",
    title: "Every enquiry in one place, with their picks attached.",
    short: "Every lead with the customer's picks, prices and number, from new to booked.",
    body: "See the hotel, the room and the price each customer chose, next to their name and phone number.",
    points: ["New, contacted, quoted, booked or lost", "Assign each lead to an agent", "Call or WhatsApp straight from the enquiry"],
    shots: [
      {
        name: "enquiry",
        w: 1600,
        h: 1000,
        alt: "A customer enquiry in PlotMyWay listing the hotels and rooms they picked with prices, plus its status and assigned agent",
      },
    ],
  },
  {
    id: "quotations",
    label: "Quotations",
    title: "Turn the enquiry into a quote they can accept.",
    short: "Built from the trip, sent as a link or PDF, and accepted online.",
    body: "The quotation starts from the trip and the customer's details. Adjust the lines, send the link, and see when they accept.",
    points: ["Itemised, or one package price", "Payment schedule and bank details", "Accept or decline from the link, or save as PDF"],
    shots: [
      {
        name: "quote",
        w: 1600,
        h: 1636,
        alt: "A PlotMyWay quotation for a Kerala trip as the customer sees it, with prices and an Accept quotation button",
      },
    ],
  },
];

export const DESIGNS = [
  {
    name: "Classic",
    shot: "classic",
    body: "Bold and editorial: a big title, a photo collage and every choice a tap away.",
    alt: "Classic itinerary design with a large title above a collage of Kerala photos",
  },
  {
    name: "Journey",
    shot: "journey",
    body: "The trip as a story. The map moves from stop to stop as your customer scrolls.",
    alt: "Journey itinerary design with a houseboat photo card beside a live map",
  },
  {
    name: "Era",
    shot: "era",
    body: "Tall lettering and full-screen photos, for trips that should feel special.",
    alt: "Era itinerary design with tall condensed lettering over a full-screen houseboat photo",
  },
];

export type Feature = { title: string; body: string; icon: string };

export const FEATURES: Feature[] = [
  {
    icon: "map",
    title: "Map-first trip editor",
    body: "Plan day by day with the route in front of you. Real places from Google, travel time between stops, and a full-screen map view for long trips.",
  },
  {
    icon: "options",
    title: "Options and room types",
    body: "Give each stop a few choices with their own photos and prices. Mark your pick as Recommended so the trip opens complete.",
  },
  {
    icon: "link",
    title: "Share link and PDF",
    body: "One link that opens on any phone, with no app and no sign-up. The same trip prints to a clean PDF.",
  },
  {
    icon: "layout",
    title: "Three page designs",
    body: "Classic, Journey or Era. Pick the look that suits the trip and switch any time: the content stays the same.",
  },
  {
    icon: "inbox",
    title: "Enquiries pipeline",
    body: "Every lead in one list, from new to booked or lost, assigned to an agent, with the trip and the customer's picks attached.",
  },
  {
    icon: "quote",
    title: "Quotations",
    body: "Line items, payment schedule and bank details, numbered your way. Sent as a link or a PDF under your logo.",
  },
  {
    icon: "library",
    title: "Saved services",
    body: "Keep your hotels, activities, restaurants and transfers in one library and drop them into any trip.",
  },
  {
    icon: "package",
    title: "Packages and group tours",
    body: "Prices by traveller, flights, inclusions, payment and cancellation terms. Group tours list departures, and customers pick a date.",
  },
];

export const COMPARISON: { row: string; pdf: string; link: string }[] = [
  { row: "Opens on any phone", pdf: "Yes, as a file to download", link: "Yes, as a web page" },
  { row: "Route on a map", pdf: "A picture at best", link: "Live map with every stop" },
  { row: "Customer picks hotels", pdf: "No, they message you", link: "Yes, with one tap" },
  { row: "Choices come back to you", pdf: "Retyped from chat", link: "Saved as an enquiry" },
  { row: "Your agency's name and contact", pdf: "Yes", link: "Yes, on every page" },
  { row: "Printable copy", pdf: "It is the copy", link: "PDF in one click" },
];

export const AUDIENCES = [
  { title: "Retail travel agencies", body: "Quote family holidays and honeymoons faster, and look bigger than you are." },
  { title: "Tour operators", body: "Copy a trip that sells, adjust it for each group, and send it again." },
  { title: "DMCs", body: "Send partner agencies a clear day-by-day plan with every option and price laid out." },
  { title: "Travel designers", body: "Show the craft in your planning, not in a 20-page attachment." },
];

/** Live sample itineraries, one per design, shared from the app. Add a new one here.
    A PDF's address changes when it is made again in the app: update `pdf` then. */
export const SAMPLES = [
  {
    design: "Classic",
    trip: "Amazing Thailand, 5 days",
    place: "Bangkok & Pattaya",
    shot: "sample-classic",
    pdf: "https://itinerary-production-media-650451443294.s3.ap-south-1.amazonaws.com/pdfs/01a29d22-adce-7327-b0f2-de24fb2cf739/01a2b451-7e84-7733-862a-6a32f6c2accc.pdf",
    href: `${SITE.appUrl}/t/amazing-thailand-5d-4n-bangkok-pattaya-ws0rbea?t=classic`,
    alt: "Classic design: a Thailand itinerary with a large title above a photo collage",
  },
  {
    design: "Journey",
    trip: "Malaysia, 5 days",
    place: "Kuala Lumpur & Genting Highlands",
    shot: "sample-journey",
    pdf: "https://itinerary-production-media-650451443294.s3.ap-south-1.amazonaws.com/pdfs/01a2a222-47d7-74d6-a58c-9463182ff81b/01a2b457-7b90-7ddd-8879-fd7e238a2327.pdf",
    href: `${SITE.appUrl}/t/malaysia-5d-4n-kuala-lumpur-genting-high-z_lik3c?t=journey`,
    alt: "Journey design: a Malaysia itinerary opening on a full-screen photo of the Petronas Towers",
  },
  {
    design: "Era",
    trip: "Magical Maldives, 5 days",
    place: "South Malé Atoll",
    shot: "sample-era",
    pdf: "https://itinerary-production-media-650451443294.s3.ap-south-1.amazonaws.com/pdfs/01a2b425-75da-75e6-b21b-3740e5dc83b4/01a2b458-a063-7b62-a7e5-a2f5eaf67203.pdf",
    href: `${SITE.appUrl}/t/magical-maldives-5d-4n-island-resort-esc-vgmjbue?t=era`,
    alt: "Era design: a Maldives itinerary with tall lettering over water villas",
  },
];
