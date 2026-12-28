import { seo } from "../../lib/seo";
import { useLocation } from "react-router";
import Closing from "../Closing";
import FaqList from "../../components/FaqList";
import Footer from "../Footer";
import Header from "../Header";
import Shot from "../../components/Shot";
import { ORIGIN, SHARE } from "../content";
import { GUIDES, type Guide } from "../guides";
import { breadcrumbSchema, faqSchema, softwareSchema } from "../schema";

/** One page for each entry of guides.ts, found by its address (src/routes.ts). */
const guideAt = (pathname: string): Guide => GUIDES.find((g) => `/${g.slug}` === pathname.replace(/\/$/, ""))!;

export function meta({ location }: { location: { pathname: string } }) {
  const guide = guideAt(location.pathname);
  const schema = [softwareSchema(ORIGIN), faqSchema(guide.faqs), breadcrumbSchema(ORIGIN, guide.label, `/${guide.slug}`)];
  return seo({ title: guide.title, description: guide.description, path: `/${guide.slug}`, share: SHARE.product, schema });
}

export default function GuidePage() {
  const guide = guideAt(useLocation().pathname);
  return (
    <>
      <Header />
      <main id="main">
        <section className="page-top" aria-labelledby="guide-title">
          <div className="wrap">
            <h1 className="h1" id="guide-title">
              {guide.h1}
            </h1>
            <p className="lede">{guide.lede}</p>
          </div>
        </section>

        <section className="section" aria-label="How it works">
          <div className="wrap tour">
            <Shot
              name={guide.shot.name}
              alt={guide.shot.alt}
              width={guide.shot.w}
              height={guide.shot.h}
              sizes="(max-width: 1280px) 92vw, 1200px"
              eager
            />
            <div className="extras">
              {guide.sections.map((s) => (
                <div key={s.title}>
                  <h2>{s.title}</h2>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="guide-faq">
          <div className="wrap faq-grid">
            <h2 className="h2" id="guide-faq">
              Common questions.
            </h2>
            <FaqList faqs={guide.faqs} />
          </div>
        </section>
        <Closing />
      </main>
      <Footer />
    </>
  );
}
