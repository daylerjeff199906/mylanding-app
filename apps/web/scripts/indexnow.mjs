import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const origin = "https://www.josesantos.site";
export const key = "ef48fab43914f0ec12343f09c4d25e45";
export const keyLocation = origin + "/" + key + ".txt";
export const manifestUrl = origin + "/indexnow-manifest.json";
export const sitemapUrl = origin + "/sitemap.xml";
export const endpoint = "https://api.indexnow.org/indexnow";
const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const validHash = /^[a-f0-9]{64}$/;
const validCommit = /^[a-f0-9]{40}$/;

export function canonicalUrl(value) {
  const url = new URL(value);
  if (url.origin !== origin || url.username || url.password || url.search || url.hash
      || url.href !== value || (url.pathname !== "/" && url.pathname.endsWith("/"))
      || !/^\/[A-Za-z0-9/_-]*$/.test(url.pathname)) {
    throw new Error("Non-canonical URL: " + value);
  }
  return url;
}

export function sitemapUrls(xml) {
  if (!/<urlset\b[^>]*>/.test(xml) || !/<\/urlset>\s*$/.test(xml)) {
    throw new Error("Expected a complete URL sitemap");
  }
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, value]) => canonicalUrl(value.trim()).href);
  if (!urls.length || new Set(urls).size !== urls.length) throw new Error("Empty or duplicate sitemap");
  return urls.sort();
}

export function validateManifest(value) {
  if (value?.version !== 1 || (value.commit !== null && !validCommit.test(value.commit))
      || !value.pages || typeof value.pages !== "object" || Array.isArray(value.pages)) {
    throw new Error("Invalid IndexNow manifest");
  }
  const urls = Object.keys(value.pages);
  if (!urls.length || urls.length > 10000) throw new Error("Invalid manifest URL count");
  for (const url of urls) {
    canonicalUrl(url);
    if (!validHash.test(value.pages[url])) throw new Error("Invalid page hash: " + url);
  }
  return value;
}

export async function buildManifest(directory = dist, commit = process.env.VERCEL_GIT_COMMIT_SHA ?? null) {
  const urls = sitemapUrls(await readFile(join(directory, "sitemap.xml"), "utf8"));
  const pages = {};
  for (const url of urls) {
    const path = canonicalUrl(url).pathname;
    const html = await readFile(join(directory, path.slice(1), "index.html"));
    // Astro is static: use the actual emitted HTML, including metadata and rendered content.
    if (!html.toString("utf8").includes('rel="canonical" href="' + url + '"')) {
      throw new Error("Canonical HTML does not match sitemap: " + url);
    }
    pages[url] = sha256(html);
  }
  const manifest = validateManifest({ version: 1, commit, pages });
  await writeFile(join(directory, "indexnow-manifest.json"), JSON.stringify(manifest) + "\n");
  const publishedKey = await readFile(join(directory, key + ".txt"), "utf8");
  if (publishedKey.trim() !== key) throw new Error("IndexNow key missing from built site");
  return manifest;
}

export function changedUrls(previous, current) {
  validateManifest(current);
  if (previous) validateManifest(previous);
  const previousPages = previous?.pages ?? {};
  return [...new Set([...Object.keys(current.pages), ...Object.keys(previousPages)])]
    .filter((url) => current.pages[url] !== previousPages[url]).sort();
}

export async function liveManifest(fetcher = fetch, expectedCommit) {
  const read = async (url) => {
    const response = await fetcher(url, {
      redirect: "error", cache: "no-store", signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error("HTTP " + response.status + " from " + url);
    return response.text();
  };
  const [keyText, xml, json] = await Promise.all([read(keyLocation), read(sitemapUrl), read(manifestUrl)]);
  if (keyText.trim() !== key) throw new Error("Production key does not match");
  const manifest = validateManifest(JSON.parse(json));
  if (expectedCommit && manifest.commit !== expectedCommit) {
    throw new Error("Production has not yet published the expected commit");
  }
  if (JSON.stringify(sitemapUrls(xml)) !== JSON.stringify(Object.keys(manifest.pages).sort())) {
    throw new Error("Live sitemap and manifest disagree");
  }
  return manifest;
}

export async function submitChanges({ previous, current, dryRun = false, fetcher = fetch }) {
  const urlList = changedUrls(previous, current);
  if (dryRun || !urlList.length) return { urlList, statuses: [] };
  const statuses = [];
  for (let i = 0; i < urlList.length; i += 10000) {
    const response = await fetcher(endpoint, {
      method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
      redirect: "error", signal: AbortSignal.timeout(30000),
      body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList: urlList.slice(i, i + 10000) }),
    });
    if (![200, 202].includes(response.status)) {
      throw new Error("IndexNow rejected submission: HTTP " + response.status);
    }
    statuses.push(response.status);
  }
  return { urlList, statuses };
}

async function main() {
  const command = process.argv[2];
  if (command === "build") {
    const manifest = await buildManifest();
    console.log("IndexNow manifest built for " + Object.keys(manifest.pages).length + " canonical pages.");
    return;
  }
  if (command !== "submit") throw new Error("Usage: node scripts/indexnow.mjs build|submit [--dry-run]");
  const dryRun = process.argv.includes("--dry-run");
  const expectedCommit = process.env.INDEXNOW_EXPECTED_COMMIT || undefined;
  if (expectedCommit && !validCommit.test(expectedCommit)) throw new Error("Invalid expected commit");
  const statePath = process.env.INDEXNOW_STATE_FILE || ".indexnow-state/manifest.json";
  let previous = null;
  try {
    previous = validateManifest(JSON.parse(await readFile(statePath, "utf8")));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  let current;
  // Vercel may report success just before the canonical domain is promoted.
  for (let attempt = 1; attempt <= 12; attempt++) {
    try {
      current = await liveManifest(fetch, expectedCommit);
      break;
    } catch (error) {
      if (attempt === 12) throw error;
      console.log("Waiting for production (" + attempt + "/12): " + error.message);
      await new Promise((resolve) => setTimeout(resolve, 10000));
    }
  }
  const result = await submitChanges({ previous, current, dryRun });
  console.log((dryRun ? "Dry run: " : "IndexNow: ") + result.urlList.length + " new, updated or removed URLs.");
  if (result.urlList.length) console.log(result.urlList.join("\n"));
  if (result.statuses.length) console.log("Submission status: " + result.statuses.join(", ") + " (received, not necessarily indexed).");
  if (!dryRun) {
    await mkdir(dirname(statePath), { recursive: true });
    await writeFile(statePath, JSON.stringify(current) + "\n");
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
