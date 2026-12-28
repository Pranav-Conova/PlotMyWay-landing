import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "./styles/global.css";
import "./styles/product.css";
import font400 from "@fontsource/poppins/files/poppins-latin-400-normal.woff2?url";
import font500 from "@fontsource/poppins/files/poppins-latin-500-normal.woff2?url";
import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts } from "react-router";

// This site loads nothing from other domains: adding analytics or an embed means adding its
// domain here. (frame-ancestors doesn't work in a meta tag; X-Frame-Options in render.yaml does that.)
const csp =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";

export const links = () => [
  { rel: "preload", href: font400, as: "font", type: "font/woff2", crossOrigin: "anonymous" as const },
  { rel: "preload", href: font500, as: "font", type: "font/woff2", crossOrigin: "anonymous" as const },
  { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: "/logo.png" },
  { rel: "manifest", href: "/site.webmanifest" },
  { rel: "sitemap", href: "/sitemap-index.xml" },
  { rel: "alternate", type: "text/plain", title: "LLM summary", href: "/llms.txt" },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <meta charSet="utf-8" />
        {/* Not in `npm run dev`, which needs inline scripts. */}
        {import.meta.env.PROD && <meta httpEquiv="Content-Security-Policy" content={csp} />}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        <Meta />
        <Links />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        {/* The published pages are plain HTML: nothing on them needs React in the browser. A site
            with a part that does renders <Scripts /> always, and allows its inline scripts in the
            policy above. */}
        {import.meta.env.DEV && <Scripts />}
        <script src="/reveal.js" defer />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}
