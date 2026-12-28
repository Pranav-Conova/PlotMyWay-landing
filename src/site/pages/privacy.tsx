import { seo } from "../../lib/seo";
import Footer from "../Footer";
import Header from "../Header";
import { ORIGIN, CONTACT, SITE } from "../content";
import { breadcrumbSchema } from "../schema";

/* Describes what this site and the app do today. Change it when either starts to collect,
   store or share something new, and move the date. */
const updated = "22 December 2026";

export const meta = () =>
  seo({
    title: "Privacy policy | PlotMyWay",
    description:
      "What PlotMyWay collects on this website and in the app, why, which services process it, and how to ask for a copy, a correction or deletion.",
    schema: [breadcrumbSchema(ORIGIN, "Privacy policy", "/privacy")],
    path: "/privacy",
  });

export default function Privacy() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="page-top" aria-labelledby="privacy-title">
          <div className="wrap">
            <h1 className="h1" id="privacy-title">
              Privacy policy
            </h1>
            <p className="lede">
              Last updated {updated}. PlotMyWay is run by {CONTACT.person} in {CONTACT.place}.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="wrap prose">
            <h2>This website</h2>
            <p>
              {new URL(ORIGIN).hostname} has no analytics, no advertising and no forms, and we set no cookies on it. Our hosting
              provider, Render, processes technical details such as your IP address to deliver the pages and keep them secure.
            </p>
            <p>
              If you email, call or message us on WhatsApp, we receive what you send and your contact details. We use them to
              reply to you.
            </p>

            <h2>Agencies that use the app</h2>
            <p>At {new URL(SITE.appUrl).hostname} we store:</p>
            <ul>
              <li>your name and email address, from the Google or Microsoft account you sign in with</li>
              <li>your agency's details, such as its name, contact details, logo and the bank details you add for quotations</li>
              <li>the itineraries, services, photos, enquiries and quotations your team creates</li>
              <li>a sign-in session, with your browser's type, so you stay signed in</li>
            </ul>
            <p>
              We use this to run the app for you. The app uses a cookie to keep you signed in, and your browser's storage to
              remember display choices.
            </p>

            <h2>Travellers who open an itinerary or a quotation</h2>
            <p>
              The travel agency that sent you the link decides what it contains. When you send your choices, the agency receives
              your name, phone number and anything else you enter. We store this for the agency. We also count how often an
              itinerary is opened. For questions about your trip or your details, contact the agency first.
            </p>

            <h2>Services we use</h2>
            <ul>
              <li>Amazon Web Services, Supabase and Render: hosting, database, files and PDFs</li>
              <li>Google Maps: maps, places and routes. Maps load from Google, which receives your IP address</li>
              <li>Google and Microsoft: sign-in</li>
              <li>An email provider: messages the app sends</li>
            </ul>
            <p>We do not sell personal data.</p>

            <h2>Your data, your request</h2>
            <p>
              To get a copy of your personal data, correct it or have it deleted, email{" "}
              <a href={`mailto:${CONTACT.email}?subject=Privacy%20request`}>{CONTACT.email}</a>. Use the same address for a
              complaint about how we handle your data.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
