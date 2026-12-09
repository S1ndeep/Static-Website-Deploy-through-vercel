import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium, devices, webkit } from "playwright";
import axe from "axe-core";

const base = process.env.SCS_PREVIEW_URL ?? "http://127.0.0.1:3010";
const canonical = "https://www.srichanukyaschool.com";
const shots = "docs/previews";
const privacy = "/privacy-policy";
const deletion = "/delete-account";

async function checkPolicy(page) {
  const initial = await page.goto(base + privacy, { waitUntil: "load" });
  assert.equal(initial.status(), 200);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), canonical + privacy);
  assert.equal(await page.locator("h1").innerText(), "Privacy Policy");
  assert.ok((await page.reload()).ok());
  const toc = page.getByRole("navigation", { name: "Contents" }).getByRole("link");
  const anchors = await toc.evaluateAll(links => links.map(link => link.hash));
  assert.equal(anchors.length, 14);
  for (const anchor of anchors) assert.equal(await page.locator(anchor).count(), 1, anchor);
  await toc.filter({ hasText: "Request Account or Data Deletion" }).click();
  assert.equal(new URL(page.url()).hash, "#deletion");
  assert.equal(await page.locator("#contact a[href^=mailto]").count(), 1);
  assert.equal(await page.locator("#contact a[href^=tel]").count(), 1);
  assert.equal(await page.locator("canvas, iframe, video").count(), 0);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  const cookies = await page.context().cookies();
  assert.equal(cookies.length, 0, "Unexpected cookie in this local session");
}

async function checkRoutes(request) {
  for (const [alias, target] of [["/privacy", privacy], ["/privacy/", privacy], ["/privacy-policy/", privacy], ["/account-deletion", deletion], ["/account-deletion/", deletion], ["/delete-account/", deletion]]) {
    const first = await request.get(base + alias, { maxRedirects: 0 });
    assert.equal(first.status(), 308, alias);
    const last = await request.get(base + alias, { maxRedirects: 3 });
    assert.equal(last.status(), 200, alias);
    assert.equal(new URL(last.url()).pathname, target, alias);
  }
  for (const [alias, target] of [["/privacy", privacy], [privacy, privacy], ["/account-deletion", deletion], [deletion, deletion]]) {
    const response = await request.get(base + alias, { headers: { Host: "srichanukyaschool.com" }, maxRedirects: 0 });
    assert.equal(response.status(), 308, alias);
    assert.equal(response.headers().location, canonical + target);
  }
  for (const path of [privacy, deletion]) {
    const response = await request.get(base + path, { headers: { Host: "www.srichanukyaschool.com" }, maxRedirects: 0 });
    assert.equal(response.status(), 200, path);
  }
  const sitemap = await (await request.get(base + "/sitemap.xml")).text();
  for (const route of [privacy, deletion]) assert.ok(sitemap.includes(canonical + route));
}

await mkdir(shots, { recursive: true });
const chrome = await chromium.launch({ channel: "chrome" });
try {
  const desktop = await chrome.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await checkRoutes(desktop.request);
  await checkPolicy(desktop);
  await desktop.goto(base + privacy);
  await desktop.screenshot({ path: shots + "/google-play-privacy-desktop.jpg", type: "jpeg", quality: 88 });
  await desktop.addScriptTag({ content: axe.source });
  const violations = await desktop.evaluate(() => window.axe.run({ runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] }).then(result => result.violations));
  assert.deepEqual(violations.map(item => item.id), []);
  for (const route of ["/contact", "/admissions"]) {
    await desktop.goto(base + route);
    assert.equal(await desktop.locator(`main a[href="${privacy}"]`).count(), 1);
    assert.equal(await desktop.locator(`footer a[href="${privacy}"]`).count(), 1);
  }
  await desktop.goto(base + deletion);
  const mail = await desktop.getByRole("link", { name: "Email an account or data deletion request" }).getAttribute("href");
  assert.ok(mail.startsWith("mailto:info@srichanukyaschool.com?subject="));
  await desktop.addScriptTag({ content: axe.source });
  const deletionViolations = await desktop.evaluate(() => window.axe.run({ runOnly: ["wcag2a", "wcag2aa"] }).then(result => result.violations));
  assert.deepEqual(deletionViolations.map(item => item.id), []);

  const mobile = await chrome.newPage({ ...devices["Pixel 7"], reducedMotion: "reduce", javaScriptEnabled: false });
  const cdp = await mobile.context().newCDPSession(mobile);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 93750 });
  for (const width of [320, 360, 390, 430]) {
    await mobile.setViewportSize({ width, height: 844 });
    await checkPolicy(mobile);
  }
  await mobile.setViewportSize({ width: 390, height: 844 });
  await mobile.goto(base + privacy);
  await mobile.screenshot({ path: shots + "/google-play-privacy-mobile.jpg", type: "jpeg", quality: 88 });
  await mobile.goto(base + privacy + "#deletion");
  await mobile.locator("#deletion").getByRole("link").click();
  assert.equal(new URL(mobile.url()).pathname, deletion);
  assert.equal(await mobile.getByRole("link", { name: "Email an account or data deletion request" }).count(), 1);
} finally { await chrome.close(); }

const safari = await webkit.launch();
try {
  const page = await safari.newPage({ ...devices["iPhone 13"], javaScriptEnabled: false, reducedMotion: "reduce" });
  await checkPolicy(page);
} finally { await safari.close(); }

console.log("Privacy routing, canonical metadata, sitemap, contact links, WCAG axe scan, fresh browser sessions, reload, throttled Android Chrome and iPhone WebKit without JavaScript passed.");
