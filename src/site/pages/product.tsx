import { cx } from "../../lib/cx";
import type { CSSProperties } from "react";
import { seo } from "../../lib/seo";
import Closing from "../Closing";
import Footer from "../Footer";
import Header from "../Header";
import Icon from "../../components/Icon";
import Shot from "../../components/Shot";
import { ORIGIN, COMPARISON, DESIGNS, FEATURES, SHARE, TOUR } from "../content";
import { breadcrumbSchema, softwareSchema } from "../schema";

const title = "Itinerary builder, enquiries and quotations | PlotMyWay";
const description =
  "See how PlotMyWay works: a map-first itinerary builder, a page where customers pick their hotel, and enquiries and quotations in one place.";
// The other features have their own row in the tour above the list.
const extra = FEATURES.filter((f) => ["library", "package", "link"].includes(f.icon));

export const meta = () =>
  seo({
    title,
    description,
    share: SHARE.product,
    schema: [softwareSchema(ORIGIN), breadcrumbSchema(ORIGIN, "Product", "/product")],
    path: "/product",
  });

export default function Product() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="page-top" aria-labelledby="product-title">
          <div className="wrap">
            <h1 className="h1" id="product-title">
              Itinerary, enquiry and quote in one place.
            </h1>
            <p className="lede">Four parts, one trip. What you plan becomes what your customer sees, picks from and accepts.</p>
          </div>
        </section>

        <section className="section" aria-label="Product tour">
          <div className="wrap tour">
            {TOUR.map((t) => (
              <article key={t.id} className="tour-row" id={t.id} data-reveal>
                <div className="tour-text">
                  <p className="tour-label">{t.label}</p>
                  <h2>{t.title}</h2>
                  <p>{t.body}</p>
                  <ul>
                    {t.points.map((point) => (
                      <li key={point}>
                        <Icon name="check" size={16} /> {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={cx("tour-shots", t.shots.length > 1 && "tour-phones")}>
                  {t.shots.map((s) => (
                    <Shot
                      key={s.name}
                      name={s.name}
                      alt={s.alt}
                      width={s.w}
                      height={s.h}
                      frame={t.shots.length > 1 ? "phone" : "window"}
                      sizes={
                        t.shots.length > 1
                          ? "(max-width: 700px) 42vw, 260px"
                          : "(max-width: 700px) 170vw, (max-width: 960px) 92vw, 740px"
                      }
                    />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section band" aria-labelledby="designs-title">
          <div className="wrap">
            <h2 className="h2" id="designs-title">
              Three designs for the customer's page.
            </h2>
            <div className="designs">
              {DESIGNS.map((d, i) => (
                <figure key={d.name} data-reveal style={{ "--i": i } as CSSProperties}>
                  <Shot name={d.shot} alt={d.alt} width={1600} height={1000} sizes="(max-width: 860px) 92vw, 390px" />
                  <figcaption>
                    <h3>{d.name}</h3>
                    <p>{d.body}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="extras">
              {extra.map((f) => (
                <div key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="compare-title">
          <div className="wrap">
            <h2 className="h2" id="compare-title">
              A PDF itinerary or a PlotMyWay link?
            </h2>
            <div className="compare-wrap">
              <table className="compare">
                <caption>Comparison of a PDF itinerary and a PlotMyWay itinerary link</caption>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="visually-hidden">Feature</span>
                    </th>
                    <th scope="col">PDF itinerary</th>
                    <th scope="col" className="us">
                      PlotMyWay link
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((c) => (
                    <tr key={c.row}>
                      <th scope="row">{c.row}</th>
                      <td>{c.pdf}</td>
                      <td className="us">{c.link}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <Closing />
      </main>
      <Footer />
    </>
  );
}
