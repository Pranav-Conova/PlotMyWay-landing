import { seo } from "../../lib/seo";
import Closing from "../Closing";
import FaqList from "../../components/FaqList";
import Footer from "../Footer";
import Header from "../Header";
import { ORIGIN, FAQS } from "../content";
import { breadcrumbSchema, faqSchema } from "../schema";

const title = "FAQ: travel itinerary software for agencies | PlotMyWay";
const description =
  "Answers for travel agencies: how long an itinerary takes, sending it on WhatsApp, hotel choices, quotations, team access and the free trial.";

export const meta = () =>
  seo({ title, description, schema: [faqSchema(FAQS), breadcrumbSchema(ORIGIN, "FAQ", "/faq")], path: "/faq" });

export default function Faq() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="page-top" aria-labelledby="faq-title">
          <div className="wrap">
            <h1 className="h1" id="faq-title">
              Questions agencies ask.
            </h1>
            <p className="lede">
              Something missing? <a href="/contact">Contact us</a>.
            </p>
          </div>
        </section>
        <section className="section" aria-label="Questions and answers">
          <div className="wrap narrow">
            <FaqList faqs={FAQS} level="h2" />
          </div>
        </section>
        <Closing />
      </main>
      <Footer />
    </>
  );
}
