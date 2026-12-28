// Runs after every build. Turns React Router's output into the static site in dist/: a page is
// faq.html, not faq/index.html, so its address stays /faq with no slash. The files only React
// in the browser would use are left out.
import { cpSync, existsSync, readdirSync, renameSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

rmSync("dist", { recursive: true, force: true });
cpSync(".build/client", "dist", { recursive: true });

for (const name of readdirSync("dist")) {
  const page = join("dist", name, "index.html");
  if (statSync(join("dist", name)).isDirectory() && existsSync(page)) {
    renameSync(page, join("dist", `${name}.html`));
    rmSync(join("dist", name), { recursive: true });
  } else if (name.endsWith(".data")) {
    rmSync(join("dist", name));
  }
}
for (const name of readdirSync("dist/_site")) if (name.endsWith(".js")) rmSync(join("dist/_site", name));
