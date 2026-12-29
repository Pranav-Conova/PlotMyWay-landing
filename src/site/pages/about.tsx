import { seo } from "../../lib/seo";
import Footer from "../Footer";
import Header from "../Header";
import { ORIGIN, CONTACT, SHARE, TRIAL, signUpUrl } from "../content";
import { breadcrumbSchema } from "../schema";

const title = "About PlotMyWay: who runs it";
const description = `PlotMyWay is itinerary software for travel agencies, run by ${CONTACT.person} in ${CONTACT.place}.`;

export const meta = () =>
  seo({
    title,
    description,
    share: SHARE.contact,
    schema: [breadcrumbSchema(ORIGIN, "About", "/about")],
    path: "/about",
  });

export default function About() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="page-top" aria-labelledby="about-title">
          <div className="wrap">
            <h1 className="h1" id="about-title">
              About PlotMyWay
            </h1>
            <p className="lede">
              PlotMyWay is run by {CONTACT.person} in {CONTACT.place}.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="wrap prose">
            <h2>What it does</h2>
            <p>
              It is itinerary software for travel agencies, tour operators and DMCs. You plan a trip on a map, send your
              customer one link, and turn their choices into a quotation.
            </p>

            <h2>Who you deal with</h2>
            <p>
              You reach {CONTACT.person} directly, by <a href={CONTACT.emailUrl}>email</a>, <a href={CONTACT.phoneUrl}>phone</a> or{" "}
              <a href={CONTACT.whatsappUrl} rel="noopener" target="_blank">
                WhatsApp
              </a>
              . More about him at{" "}
              <a href={CONTACT.website} rel="noopener" target="_blank">
                pranavt.com
              </a>
              , or on:
            </p>
            <ul>
              {CONTACT.profiles.map((p) => (
                <li key={p.url}>
                  <a href={p.url} rel="noopener" target="_blank">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>

            <h2>Try it first</h2>
            <p>
              {TRIAL.note} <a href={signUpUrl}>{TRIAL.cta}</a>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
