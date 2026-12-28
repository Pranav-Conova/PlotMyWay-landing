import { cx } from "../lib/cx";
import type { CSSProperties } from "react";
/* The three plans and the one-time option, on /pricing. */
import Icon from "../components/Icon";
import { OWN_APP, PERIOD, PLANS, TRIAL, contactLabel, signUpUrl } from "./content";

export default function Pricing() {
  return (
    <>
      <div className="plans">
        {PLANS.map((p, i) => (
          <article
            key={p.name}
            className={cx("plan", p.featured && "plan-featured")}
            data-reveal
            style={{ "--i": i } as CSSProperties}
          >
            <h3>{p.name}</h3>
            <p className="plan-users">{p.users}</p>
            {p.price === null ? (
              <p className="plan-price">
                <strong>Let's talk</strong>
              </p>
            ) : (
              <p className="plan-price">
                <strong>${p.price}</strong> <span>per {PERIOD}</span>
              </p>
            )}
            <p className="plan-body">{p.body}</p>
            <ul>
              {p.points.map((point) => (
                <li key={point}>
                  <Icon name="check" size={16} /> {point}
                </li>
              ))}
            </ul>
            {p.price === null ? (
              <a className="btn btn-ghost" href="/contact">
                {contactLabel}
              </a>
            ) : (
              <a className={cx("btn", p.featured ? "btn-lime" : "btn-ghost")} href={signUpUrl}>
                {TRIAL.cta}
              </a>
            )}
          </article>
        ))}
      </div>

      <p className="plans-note">{TRIAL.note}</p>

      <aside className="own" aria-labelledby="own-title" data-reveal>
        <div>
          <h3 id="own-title">{OWN_APP.title}</h3>
          <p>{OWN_APP.body}</p>
        </div>
        <a className="btn btn-lime" href="/contact">
          {contactLabel} <Icon name="arrow" size={18} />
        </a>
      </aside>
    </>
  );
}
