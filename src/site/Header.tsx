import { useLocation } from "react-router";
import Logo from "./Logo";
import { NAV, signInUrl, signUpUrl } from "./content";

export default function Header() {
  const here = useLocation().pathname.replace(/(.)\/$/, "$1");
  const current = (href: string) => (here === href ? "page" : undefined);
  return (
    <header className="header">
      <div className="wrap">
        <a className="brand" href="/" aria-label="PlotMyWay home">
          <Logo height={30} />
        </a>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} aria-current={current(n.href)}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="header-cta">
          <a className="sign-in" href={signInUrl}>
            Sign in
          </a>
          <a className="btn btn-lime" href={signUpUrl}>
            Get started
          </a>
          {/* Phones: the same links, without JavaScript. */}
          <details className="menu">
            <summary>
              <span className="visually-hidden">Menu</span>
              <i aria-hidden="true"></i>
            </summary>
            <nav aria-label="Menu">
              {NAV.map((n) => (
                <a key={n.href} href={n.href} aria-current={current(n.href)}>
                  {n.label}
                </a>
              ))}
              <a href={signInUrl}>Sign in</a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
