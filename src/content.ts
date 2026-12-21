/*
 * Everything the page says, in one place. The page, the structured data (JSON-LD) and
 * llms.txt all read from here, so a change to a question or a fact shows up everywhere.
 *
 * Rule for this file: describe only what the product does today. Research figures carry
 * their source, and they describe how people decide, never results of PlotMyWay itself.
 */

export const SITE = {
  name: "PlotMyWay",
  tagline: "Itinerary software for travel agencies",
  description:
    "PlotMyWay is itinerary software for travel agencies, tour operators and DMCs. Build a day-by-day trip on a map, send it as one link or a PDF, and let customers pick their hotels and send their choices back to you.",
  appUrl: import.meta.env.PUBLIC_APP_URL ?? "https://app.plotmyway.com",
  locale: "en_IN",
};

export const signInUrl = `${SITE.appUrl}/login`;
// "Get started": the app's sign-up wording of the same page.
export const signUpUrl = `${SITE.appUrl}/signup`;

export type Faq = { q: string; a: string };

/* Answer first, in the first sentence, so a search answer box or an AI assistant can quote it. */
export const FAQS: Faq[] = [
  {
    q: "What is PlotMyWay?",
    a: "PlotMyWay is itinerary software for travel agencies, tour operators and destination management companies (DMCs). Agents build a day-by-day trip on a map, then send it to the customer as one link or a PDF. The customer can choose between the hotel or activity options the agent offered and send those choices back as an enquiry.",
  },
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
    a: "Yes. PlotMyWay makes quotations with line items, a payment schedule and your bank details, and sends them as a link or a PDF. Quote numbers and default terms are set once in Settings.",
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
    body: "Search places with Google, drop them into days, and see the travel time between stops. Offer two or three hotels where the customer should choose.",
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
    title: "Two finished designs",
    body: "Classic, a magazine-style page, or Journey, a story that scrolls across the map day by day. Switch any time.",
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
    icon: "team",
    title: "Built for a team",
    body: "Owners, admins and agents share one workspace, so a trip can pass between colleagues without a single forwarded file.",
  },
];

export type Insight = {
  figure: string;
  label: string;
  finding: string;
  inProduct: string;
  source: { name: string; url: string };
};

/* How people decide on a trip, and what the product does about it. Each finding is cited. */
export const INSIGHTS: Insight[] = [
  {
    figure: "30% vs 3%",
    label: "Fewer choices, more decisions",
    finding:
      "Shoppers offered 6 jams were about ten times as likely to buy as those offered 24. Later reviews find the effect smaller, but strongest when options are hard to compare, like hotels in a place you have never been.",
    inProduct: "Two or three options per stop, side by side, with the price on each.",
    source: { name: "Iyengar & Lepper, 2000", url: "https://sive.rs/jam" },
  },
  {
    figure: "Default",
    label: "An expert's pick is a strong start",
    finding:
      "People tend to keep the option already chosen for them, partly because a default reads as advice from someone who knows better.",
    inProduct: "Your Recommended option is pre-selected. Changing it takes one tap.",
    source: { name: "Johnson & Goldstein, 2003", url: "https://coglode.com/nuggets/default-effect" },
  },
  {
    figure: "19% → 34%",
    label: "A head start gets finished",
    finding:
      "Loyalty cards that came with two stamps already on them were completed almost twice as often as blank cards that needed the same number of purchases.",
    inProduct: "The trip arrives ready. The customer adjusts it instead of building it.",
    source: { name: "Nunes & Drèze, 2006", url: "https://siliconcanals.com/?p=108707" },
  },
  {
    figure: "72 studies",
    label: "Holidays are decided together",
    finding:
      "Across 72 studies, holiday and destination choices are mostly made jointly by couples and families, not by the one person who made the enquiry.",
    inProduct: "One link the whole family can open, on their own phones, at their own pace.",
    source: {
      name: "Family decision-making review",
      url: "https://repository.library.cofc.edu/items/ffb0897c-7c06-4dfa-8267-7c423149a81a/full",
    },
  },
  {
    figure: "Before > after",
    label: "Anticipation sells the trip",
    finding:
      "In a Dutch study, holidaymakers were happiest in the weeks before they left, more than after they came back. Looking forward is part of what people buy.",
    inProduct: "Big photos, the route on a map and a day-by-day story, not a table of hotel names.",
    source: { name: "Nawijn et al., 2010", url: "https://bakadesuyo.com/2017/06/great-vacation/" },
  },
  {
    figure: "0 timers",
    label: "Trust beats pressure",
    finding:
      "Fake countdowns and 'only 2 left' messages lower trust in the seller, and India's consumer regulator has published guidelines against such dark patterns since November 2023.",
    inProduct: "No fake urgency on your customer's page. Just the trip, the prices and you.",
    source: { name: "Mathur et al., Princeton", url: "https://paw.princeton.edu/article/computer-science-troubling-online-shopping-habits-vendors-practices-might-be-blame" },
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
