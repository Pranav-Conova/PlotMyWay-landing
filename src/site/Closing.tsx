/* The last thing on a page: start the trial, or reach a person. */
import Icon from "../components/Icon";
import { CONTACT, TRIAL, signUpUrl } from "./content";

export default function Closing() {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="wrap">
        <div>
          <h2 id="closing-title">Try it on your next enquiry.</h2>
          <p>{TRIAL.note}</p>
        </div>
        <div className="actions">
          <a className="btn btn-lime" href={signUpUrl}>
            {TRIAL.cta} <Icon name="arrow" size={18} />
          </a>
          <a className="btn btn-ghost" href={CONTACT.whatsappUrl} rel="noopener" target="_blank">
            <Icon name="whatsapp" size={18} /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
