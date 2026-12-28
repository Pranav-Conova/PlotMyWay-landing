import { cx } from "../../lib/cx";
import type { CSSProperties } from "react";
import { seo } from "../../lib/seo";
import Closing from "../Closing";
import Footer from "../Footer";
import Header from "../Header";
import Icon from "../../components/Icon";
import Shot from "../../components/Shot";
import { ORIGIN, PERIOD, PLANS, SAMPLES, TOUR, TRIAL, signUpUrl } from "../content";
import { softwareSchema } from "../schema";

const title = "PlotMyWay: itinerary software for travel agencies and DMCs";
const description = `Build a trip itinerary in 10 minutes, share it as one link or PDF, and handle enquiries and quotes in one place. ${TRIAL.short}.`;

export const meta = () => seo({ title, description, schema: [softwareSchema(ORIGIN)], path: "/" });

export default function Home() {
  return (
    <>
      <Header />

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap">
            <div className="hero-text">
              <h1 id="hero-title">A full trip itinerary in 10 minutes.</h1>
              <div>
                <p className="lede">
                  PlotMyWay is itinerary software for travel agencies, tour operators and DMCs. Plan the trip on a map, send one
                  link, and turn your customer's choices into a quotation.
                </p>
                <div className="actions">
                  <a className="btn btn-lime" href={signUpUrl}>
                    {TRIAL.cta} <Icon name="arrow" size={18} />
                  </a>
                  <a className="btn btn-ghost" href="/product">
                    See the product
                  </a>
                </div>
                <p className="fine">{TRIAL.note}</p>
              </div>
            </div>

            <div className="hero-screens">
              <Shot
                name="map"
                alt="PlotMyWay map editor: day two of a Kerala trip with the drive to Munnar drawn on the map and travel times between stops"
                width={2400}
                height={1500}
                widths={[800, 1600, 2400]}
                sizes="(max-width: 700px) 180vw, (max-width: 1280px) 92vw, 1200px"
                eager
              />
              <Shot
                name="classic-phone"
                alt="The same Kerala trip as the customer sees it on a phone"
                width={780}
                height={1688}
                frame="phone"
                sizes="(max-width: 700px) 150px, 250px"
                eager
              />
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="overview-title">
          <div className="wrap">
            <h2 className="h2" id="overview-title">
              From first enquiry to accepted quote.
            </h2>
            <div className="overview">
              {TOUR.map((t) => (
                <a key={t.id} className="card" href={`/product#${t.id}`} data-reveal>
                  <div className="card-text">
                    <h3>{t.label}</h3>
                    <p>{t.short}</p>
                  </div>
                  <div className={cx("card-shot", t.shots.length > 1 && "card-phones")}>
                    {t.shots.map((s) => (
                      <Shot
                        key={s.name}
                        name={s.name}
                        alt={s.alt}
                        width={s.w}
                        height={s.h}
                        frame={t.shots.length > 1 ? "phone" : "window"}
                        sizes={t.shots.length > 1 ? "200px" : "(max-width: 700px) 170vw, 560px"}
                      />
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section band" id="templates" aria-labelledby="templates-title">
          <div className="wrap">
            <h2 className="h2" id="templates-title">
              Open a live itinerary template.
            </h2>
            <div className="designs">
              {SAMPLES.map((t, i) => (
                <figure key={t.shot} data-reveal style={{ "--i": i } as CSSProperties}>
                  <a className="sample" href={t.href} target="_blank" rel="noopener">
                    <div className="shot shot-window">
                      <div className="shot-bar" aria-hidden="true">
                        <i></i>
                        <i></i>
                        <i></i>
                      </div>
                      <div className="shot-view">
                        <img src={`/img/app/${t.shot}.jpg`} alt={t.alt} width="1395" height="852" loading="lazy" />
                      </div>
                    </div>
                    <figcaption>
                      <h3>{t.design}</h3>
                      <p>
                        {t.trip} · {t.place}
                      </p>
                      <span>
                        View live itinerary <Icon name="arrow" size={16} />
                      </span>
                    </figcaption>
                  </a>
                  <a className="sample-pdf" href={t.pdf} target="_blank" rel="noopener">
                    Open PDF<span className="visually-hidden"> of {t.trip}</span>
                  </a>
                </figure>
              ))}
            </div>
            <p className="samples-note">
              More templates can be added based on your feedback. <a href="/contact">Tell us what you'd like to see</a>.
            </p>
          </div>
        </section>

        <section className="section prices" aria-labelledby="prices-title">
          <div className="wrap">
            <div>
              <h2 className="h2" id="prices-title">
                Simple pricing.
              </h2>
              <p className="lede">A monthly plan, or your own application for a one-time payment.</p>
              <a className="btn btn-ghost" href="/pricing">
                Compare plans <Icon name="arrow" size={18} />
              </a>
            </div>
            <dl>
              {PLANS.map((p) => (
                <div key={p.name}>
                  <dt>
                    {p.name} <span>{p.users}</span>
                  </dt>
                  <dd>
                    {p.price === null ? (
                      "Let's talk"
                    ) : (
                      <>
                        ${p.price} <span>per {PERIOD}</span>
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Closing />
      </main>

      <Footer />
    </>
  );
}
