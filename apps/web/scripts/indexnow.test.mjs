import assert from "node:assert/strict";
import test from "node:test";
import { changedUrls, liveManifest, submitChanges, sitemapUrls, origin, key, keyLocation, manifestUrl, sitemapUrl, endpoint } from "./indexnow.mjs";

const a = origin + "/";
const b = origin + "/servicios";
const c = origin + "/proyectos";
const h1 = "a".repeat(64);
const h2 = "b".repeat(64);
const manifest = (pages, commit = "c".repeat(40)) => ({ version: 1, commit, pages });
const xml = (urls) => '<urlset>' + urls.map((url) => '<url><loc>' + url + '</loc></url>').join("") + '</urlset>';

test("canonical URLs only; reject redirects, duplicates and unexpected host", () => {
  assert.deepEqual(sitemapUrls(xml([b, a])), [a, b]);
  for (const url of [b + "/", "https://josesantos.site/", "https://example.org/", a + "?q=1"]) {
    assert.throws(() => sitemapUrls(xml([url])), /Non-canonical/);
  }
  assert.throws(() => sitemapUrls(xml([a, a])), /duplicate/);
});

test("first run, changes, deletion and no change", () => {
  const previous = manifest({ [a]: h1, [b]: h1 });
  const current = manifest({ [a]: h2, [c]: h1 });
  assert.deepEqual(changedUrls(null, previous), [a, b]);
  assert.deepEqual(changedUrls(previous, current), [a, c, b]);
  assert.deepEqual(changedUrls(current, current), []);
});

test("live validation verifies exact public key, sitemap and expected deployment", async () => {
  const current = manifest({ [a]: h1, [b]: h1 });
  const responses = { [keyLocation]: key, [sitemapUrl]: xml([a, b]), [manifestUrl]: JSON.stringify(current) };
  const fakeFetch = async (url) => new Response(responses[url] ?? "", { status: 200 });
  assert.deepEqual(await liveManifest(fakeFetch, current.commit), current);
  await assert.rejects(liveManifest(fakeFetch, "a".repeat(40)), /expected commit/);
  responses[sitemapUrl] = xml([a]);
  await assert.rejects(liveManifest(fakeFetch), /disagree/);
  responses[keyLocation] = "wrong";
  await assert.rejects(liveManifest(fakeFetch), /key does not match/);
});

test("submit only changed URLs to IndexNow; no-op and dry run never POST", async () => {
  const previous = manifest({ [a]: h1, [b]: h1 });
  const current = manifest({ [a]: h2, [c]: h1 });
  let calls = 0;
  const fetcher = async (url, options) => {
    calls++;
    assert.equal(url, endpoint);
    assert.equal(options.method, "POST");
    assert.deepEqual(JSON.parse(options.body), { host: "www.josesantos.site", key, keyLocation, urlList: [a, c, b] });
    return new Response("", { status: 202 });
  };
  assert.equal((await submitChanges({ previous, current, dryRun: true, fetcher })).statuses.length, 0);
  await submitChanges({ previous: current, current, fetcher });
  assert.equal(calls, 0);
  assert.deepEqual((await submitChanges({ previous, current, fetcher })).statuses, [202]);
  assert.equal(calls, 1);
  await assert.rejects(submitChanges({ previous, current, fetcher: async () => new Response("", { status: 429 }) }), /HTTP 429/);
});
