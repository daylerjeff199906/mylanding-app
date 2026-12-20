import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const base = "https://www.josesantos.site";
const pairs = [
  ["/", "/en"], ["/proyectos", "/en/work"], ["/contacto", "/en/contact"]
];
const pages = [...pairs.flat(), "/manifiesto"];
const htmlFor = (path) => readFileSync(join(dist, path.slice(1), "index.html"), "utf8");
const tagAttrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]));
const getTags = (html, tagName) => [...html.matchAll(new RegExp(`<${tagName}\\b[^>]*>`, "g"))].map(([tag]) => tagAttrs(tag));

const titles = new Set();
for (const path of pages) {
  const html = htmlFor(path);
  const links = getTags(html, "link");
  const metas = getTags(html, "meta");
  assert.equal(links.find((tag) => tag.rel === "canonical")?.href, base + path, path + ": canonical");
  assert.equal(metas.find((tag) => tag.property === "og:url")?.content, base + path, path + ": Open Graph URL");
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert.ok(title, path + ": title");
  assert.ok(!titles.has(title), path + ": unique title");
  titles.add(title);
  assert.ok(metas.find((tag) => tag.name === "description")?.content, path + ": description");
  const pair = pairs.find((routes) => routes.includes(path));
  const alternates = links.filter((tag) => tag.rel === "alternate" && tag.hreflang);
  assert.deepEqual(Object.fromEntries(alternates.map((tag) => [tag.hreflang, tag.href])),
    pair ? { es: base + pair[0], en: base + pair[1], "x-default": base + pair[0] } : {},
    path + ": language alternatives");
  const schema = JSON.parse(html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? "{}");
  const person = schema["@graph"]?.find((node) => node["@type"] === "Person");
  assert.equal(person?.name, "José Jefferson Santos Panaifo", path + ": public identity");
  assert.equal(person?.workLocation?.address?.addressLocality, "Iquitos");
  assert.ok(person?.sameAs.includes("https://github.com/daylerjeff199906"));
  assert.ok(person?.email && person?.telephone);
  const page = schema["@graph"]?.find((node) => node["@id"] === base + path + "#webpage");
  assert.ok(page, path + ": WebPage schema");
  assert.equal(page["@type"], path === "/" || path === "/en" ? "ProfilePage" :
    path.includes("contact") ? "ContactPage" : path === "/manifiesto" ? "WebPage" : "CollectionPage");
  if (path !== "/" && path !== "/en") assert.ok(schema["@graph"].some((node) => node["@type"] === "BreadcrumbList"));
  assert.ok(!html.includes('href="https://github.com"') && !html.includes('href="https://github.com/"'));
  assert.ok(!html.includes("Lima, Perú") && !html.includes("Lima, Peru") && !html.includes("COT (UTC-5)"));
  assert.ok(html.includes("https://github.com/daylerjeff199906"));
}

const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url).sort(), pages.map((path) => base + path).sort());
const robots = readFileSync(join(dist, "robots.txt"), "utf8");
assert.ok(robots.includes("User-agent: OAI-SearchBot\nAllow: /"));
assert.ok(robots.includes(`Sitemap: ${base}/sitemap.xml`));

for (const [alias, target] of [["/en/contacto", "/en/contact"], ["/en/proyectos", "/en/work"]]) {
  // An Astro static build may generate an HTML redirect; Vercel handles the HTTP 308.
  const file = join(dist, alias.slice(1), "index.html");
  if (existsSync(file)) {
    const html = readFileSync(file, "utf8");
    assert.ok(html.includes(target), alias + ": redirect destination");
    assert.ok(!html.includes('application/ld+json'), alias + ": no duplicate profile page");
  }
}
console.log(`SEO validation passed for ${pages.length} canonical pages, reciprocal language variants, schema, sitemap, robots and legacy redirects.`);
