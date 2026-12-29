import Logo from "./Logo";
import { CONTACT, NAV, SITE, signInUrl, signUpUrl } from "./content";
import { GUIDES } from "./guides";

export default function Footer() {
  return (
    <footer className="footer dark">
      <div className="wrap">
        <div>
          <a className="brand" href="/" aria-label="PlotMyWay home">
            <Logo height={34} />
          </a>
          <p>{SITE.tagline}.</p>
        </div>
        <div>
          <h2>PlotMyWay</h2>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
            <li>
              <a href="/about">About</a>
            </li>
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <a href={`/${g.slug}`}>{g.label}</a>
              </li>
            ))}
            <li>
              <a href={signInUrl}>Sign in</a>
            </li>
            <li>
              <a href={signUpUrl}>Get started</a>
            </li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li>
              <a href={CONTACT.emailUrl}>{CONTACT.email}</a>
            </li>
            <li>
              <a href={CONTACT.phoneUrl}>{CONTACT.phone}</a>
            </li>
            <li>
              <a href={CONTACT.whatsappUrl} rel="noopener" target="_blank">
                WhatsApp
              </a>
            </li>
            <li>{CONTACT.place}</li>
          </ul>
        </div>
        <div className="footer-base">
          <span>
            © {new Date().getFullYear()} PlotMyWay. Run by {CONTACT.person}.
          </span>
          <span>Screens show a sample agency and trip.</span>
          <a href="/privacy">Privacy policy</a>
        </div>
      </div>
    </footer>
  );
}
