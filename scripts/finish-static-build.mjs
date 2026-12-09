import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "dist", "public");
const routes = JSON.parse(await readFile(path.join(root, "static-routes.json"), "utf8"));
const template = await readFile(path.join(out, "index.html"), "utf8");
const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
for (const route of routes) {
  const directory = path.join(out, route.path.replace(/^\//, ""));
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "index.html"), template.replace(/<title>.*?<\/title>/s, `<title>${escape(route.title)}</title>`));
}
await writeFile(path.join(out, "404.html"), template.replace(/<title>.*?<\/title>/s, "<title>Page not found | College AI Literacy Hub</title>"));
await writeFile(path.join(out, ".nojekyll"), "");
console.log(`Prepared ${routes.length} static route entry points and a 404 fallback. No server or database is required.`);
