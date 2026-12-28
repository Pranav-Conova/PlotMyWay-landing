import { index, route, type RouteConfig } from "@react-router/dev/routes";
import { PAGES } from "./site/pages";

export default [
  ...PAGES.map(({ path, file }) =>
    path === "/" ? index(`site/pages/${file}.tsx`) : route(path.slice(1), `site/pages/${file}.tsx`, { id: path.slice(1) }),
  ),
  route("404", "site/pages/not-found.tsx"),
  route("llms.txt", "site/pages/llms.ts"),
  route("robots.txt", "site/pages/robots.ts"),
  route("sitemap-index.xml", "lib/sitemap-index.ts"),
  route("sitemap-0.xml", "lib/sitemap.ts"),
] satisfies RouteConfig;
