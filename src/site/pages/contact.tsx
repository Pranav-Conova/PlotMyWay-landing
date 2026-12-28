import { seo } from "../../lib/seo";
import Footer from "../Footer";
import Header from "../Header";
import Icon from "../../components/Icon";
import { ORIGIN, CONTACT, SHARE } from "../content";
import { breadcrumbSchema } from "../schema";

const title = "Contact PlotMyWay: pricing, setup and your own app";
const description = `Talk to PlotMyWay about agency pricing, setup or your own application. Email ${CONTACT.email}, or call or WhatsApp ${CONTACT.phone}.`;
const schema = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${ORIGIN}/contact`,
    name: title,
    about: { "@id": `${ORIGIN}/#org` },
  },
  breadcrumbSchema(ORIGIN, "Contact", "/contact"),
];

export const meta = () => seo({ title, description, share: SHARE.contact, schema, path: "/contact" });

export default function Contact() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="contact" aria-labelledby="contact-title">
          <div className="wrap">
            <div>
              <h1 className="h1" id="contact-title">
                Talk to us.
              </h1>
              <p className="lede">
                Ask about a price for your agency, help getting started, or your own application for a one-time payment. You reach{" "}
                {CONTACT.person} directly.
              </p>
              <div className="actions">
                <a className="btn btn-lime" href={CONTACT.whatsappUrl} rel="noopener" target="_blank">
                  <Icon name="whatsapp" size={18} /> Message on WhatsApp
                </a>
                <a className="btn btn-ghost" href={CONTACT.emailUrl}>
                  Send an email
                </a>
              </div>
            </div>
            <dl className="contact-list">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={CONTACT.emailUrl}>{CONTACT.email}</a>
                </dd>
              </div>
              <div>
                <dt>Phone and WhatsApp</dt>
                <dd>
                  <a href={CONTACT.phoneUrl}>{CONTACT.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{CONTACT.place}</dd>
              </div>
              <div>
                <dt>Website</dt>
                <dd>
                  <a href={CONTACT.website} rel="noopener" target="_blank">
                    pranavt.com
                  </a>
                </dd>
              </div>
              <div>
                <dt>Profiles</dt>
                <dd className="profiles">
                  {CONTACT.profiles.map((p) => (
                    <a key={p.url} href={p.url} rel="noopener" target="_blank">
                      {p.name}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
