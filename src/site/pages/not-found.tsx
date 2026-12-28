import { seo } from "../../lib/seo";

export const meta = () =>
  seo({
    title: "Page not found · PlotMyWay",
    description: "This page doesn't exist. Head back to PlotMyWay's home page.",
    noindex: true,
    path: "/404",
  });

export default function NotFound() {
  return (
    <main
      id="main"
      className="dark"
      style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: 40 }}
    >
      <div>
        <span className="eyebrow">404</span>
        <h1 style={{ fontSize: "clamp(40px,7vw,72px)", marginTop: 16 }}>Off the map.</h1>
        <p className="lede" style={{ marginInline: "auto" }}>
          This page doesn't exist. The trip continues from the home page.
        </p>
        <p style={{ marginTop: 32 }}>
          <a className="btn btn-lime" href="/">
            Back to PlotMyWay
          </a>
        </p>
      </div>
    </main>
  );
}
