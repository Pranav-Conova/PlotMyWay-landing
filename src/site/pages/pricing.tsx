import { seo } from "../../lib/seo";
import FaqList from "../../components/FaqList";
import Footer from "../Footer";
import Header from "../Header";
import Pricing from "../Pricing";
import { ORIGIN, PERIOD, PLANS, PRICING_FAQS, SHARE, TRIAL } from "../content";
import { breadcrumbSchema, faqSchema, softwareSchema } from "../schema";

const [solo, team] = PLANS;
const title = "PlotMyWay pricing: itinerary software for travel agencies";
const description = `PlotMyWay costs $${solo.price} per ${PERIOD} for one user and $${team.price} per ${PERIOD} for up to 5. ${TRIAL.note}`;

const schema = [softwareSchema(ORIGIN), faqSchema(PRICING_FAQS), breadcrumbSchema(ORIGIN, "Pricing", "/pricing")];

export const meta = () => seo({ title, description, share: SHARE.pricing, schema, path: "/pricing" });

export default function PricingPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="page-top" aria-labelledby="pricing-title">
          <div className="wrap">
            <h1 className="h1" id="pricing-title">
              Priced by the size of your team.
            </h1>
            <p className="lede">
              ${solo.price} per {PERIOD} for one user, ${team.price} per {PERIOD} for a team of up to 5. For a full agency, we
              agree the price with you.
            </p>
            <Pricing />
          </div>
        </section>

        <section className="section" aria-labelledby="pricing-faq">
          <div className="wrap faq-grid">
            <h2 className="h2" id="pricing-faq">
              Pricing questions.
            </h2>
            <FaqList faqs={PRICING_FAQS} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
