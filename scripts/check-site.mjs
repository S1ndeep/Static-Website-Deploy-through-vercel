import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium, firefox, webkit, devices } from "playwright";
import axe from "axe-core";

const base = process.env.SCS_PREVIEW_URL ?? "http://127.0.0.1:3010";
const root = "docs/visual-upgrade";
const screens = `${root}/after`;
const routes = ["/", "/about", "/academics", "/campus", "/activities", "/student-life", "/achievements", "/events", "/admissions", "/contact", "/privacy-policy", "/delete-account", "/community-guidelines"];
const widths = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920];
const chapters = ["arrival", "campus", "gate", "legacy", "academics", "technology", "stages", "achievement", "life", "leadership", "transport", "visit"];
const flags = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"];
const report = { routes, widths, browsers: [], scenes: {}, accessibility: {}, metrics: {}, functionality: [] };

async function visit(page, route) {
  const response = await page.goto(base + route, { waitUntil: "load" });
  assert.equal(response.status(), 200, route);
  assert.equal(await page.locator("h1").count(), 1, route);
  const canonical = new URL(await page.locator('link[rel="canonical"]').getAttribute("href"));
  assert.equal(canonical.pathname, new URL(route, base).pathname, route);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert.ok(overflow <= 1, `Horizontal overflow on ${route}: ${overflow}px`);
  const broken = await page.locator("img").evaluateAll(images => images.filter(img => img.complete && img.currentSrc && !img.naturalWidth).map(img => img.currentSrc));
  assert.deepEqual(broken, [], route);
}
async function live(page) {
  const stage = page.locator('[data-world-status="live"]');
  await stage.waitFor({ timeout: 24000 });
  const evidence = await stage.evaluate(element => {
    const canvas = element.querySelector("canvas");
    const gl = canvas?.getContext("webgl2");
    return { mode: element.dataset.worldStatus, quality: element.dataset.renderQuality, width: canvas?.width, height: canvas?.height, drawCalls: Number(canvas?.dataset.drawCalls), webgl2: !!gl && !gl.isContextLost() };
  });
  assert.ok(evidence.webgl2 && evidence.drawCalls > 0, "Expected an active WebGL2 renderer");
  return evidence;
}
async function snapshot(page, name) {
  await page.screenshot({ path: `${screens}/${name}.jpg`, type: "jpeg", quality: 86, scale: "css" });
}
async function travel(page, index, { liveScene = true, progress = 0, smooth = false } = {}) {
  await page.evaluate(({ index, progress, smooth }) => {
    const el = document.querySelectorAll("[data-chapter]")[index];
    scrollTo({ top: el.getBoundingClientRect().top + scrollY + el.clientHeight * progress, behavior: smooth ? "smooth" : "instant" });
  }, { index, progress, smooth });
  if (liveScene) await page.waitForFunction(chapter => document.querySelector("[data-live-scene]")?.dataset.scene === chapter, chapters[index]);
  else {
    const poster = page.locator(`[data-poster-art="${chapters[index]}"] img`).last();
    await poster.waitFor();
    await poster.evaluate(img => img.decode());
  }
}

await mkdir(screens, { recursive: true });
const chrome = await chromium.launch({ channel: "chrome", args: flags });
try {
  const desktop = await chrome.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  desktop.on("pageerror", error => errors.push(error.message));
  desktop.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  await visit(desktop, "/");
  const emblem = await desktop.request.get(base + "/logo-mark.svg");
  assert.ok(emblem.ok());
  assert.match(await emblem.text(), /<title[^>]*>Chanakya emblem<\/title>/);
  for (const selector of ["header .public-brand img", "footer .public-brand img"]) {
    const mark = desktop.locator(selector);
    assert.equal(await mark.getAttribute("src"), "/logo-mark.svg");
    await mark.evaluate(image => {
      image.loading = "eager";
      return image.decode();
    });
  }
  const touchIcon = await desktop.locator('link[rel="apple-touch-icon"]').getAttribute("href");
  assert.ok((await desktop.request.get(new URL(touchIcon, base).href)).ok());
  const favicon = await desktop.request.get(base + "/favicon.ico");
  assert.ok(favicon.ok());
  assert.ok((await favicon.body()).readUInt16LE(4) > 1, "Expected favicon sizes for multiple displays");
  report.scenes.desktop = { ...(await live(desktop)), chapters: [] };
  for (let i = 0; i < chapters.length; i++) {
    await travel(desktop, i, { progress: i === 2 ? .26 : 0 });
    await desktop.waitForTimeout(480);
    await snapshot(desktop, `desktop-${chapters[i]}`);
    report.scenes.desktop.chapters.push(await desktop.locator("[data-live-scene]").getAttribute("data-scene"));
  }
  await travel(desktop, 5);
  await desktop.getByRole("button", { name: "Robotic arm", exact: true }).click();
  await desktop.getByText("A robotic arm uses joints").waitFor();
  assert.equal(await desktop.getByRole("button", { name: "Robotic arm", exact: true }).getAttribute("aria-pressed"), "true");
  await desktop.getByRole("button", { name: "Pause motion" }).click();
  assert.equal(await desktop.getByRole("button", { name: "Resume motion" }).getAttribute("aria-pressed"), "true");
  await desktop.getByRole("button", { name: "Resume motion" }).click();
  await desktop.getByRole("button", { name: "Our School" }).click();
  await desktop.keyboard.press("Escape");
  assert.equal(await desktop.locator(":focus").innerText(), "Our School");
  assert.deepEqual(errors, []);
  report.functionality.push("Automatic live canvas, animated gate and transport, chapter navigation, touch-operated mobile camera, Chanakya branding, educational object focus and keyboard controls");

  const mobile = await chrome.newPage({ ...devices["iPhone 13"], reducedMotion: "reduce" });
  await mobile.addInitScript(() => {
    Object.defineProperty(navigator, "connection", { configurable: true, value: { effectiveType: "2g", saveData: false } });
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, attributes) {
      if (type === "webgl2" && attributes?.failIfMajorPerformanceCaveat) return null;
      return getContext.apply(this, arguments);
    };
  });
  await visit(mobile, "/");
  report.scenes.mobile = { ...(await live(mobile)), chapters: [] };
  assert.equal(await mobile.locator(".world-stage-controls--desktop").isVisible(), false);
  const mobileControls = mobile.locator(".world-stage-controls--mobile");
  const compactChrome = await mobileControls.boundingBox();
  const heroActions = await mobile.locator(".world-hero .action-row").boundingBox();
  assert.ok(compactChrome && heroActions && compactChrome.y >= heroActions.y + heroActions.height, "Mobile controls must sit below the homepage links");
  for (const label of ["Resume motion", "Rotate campus"]) {
    const button = mobile.getByRole("button", { name: label });
    assert.equal(await button.isEnabled(), true);
    assert.ok(await button.evaluate(element => element.getBoundingClientRect().bottom <= innerHeight), label + " must be on the first screen");
  }
  const mobileCanvas = mobile.locator("canvas[data-live-scene]");
  const initialFrames = Number(await mobileCanvas.getAttribute("data-render-frames"));
  await mobile.getByRole("button", { name: "Resume motion" }).tap();
  await mobile.waitForFunction(start => Number(document.querySelector("canvas[data-live-scene]").dataset.renderFrames) > start + 1, initialFrames);
  await mobile.getByRole("button", { name: "Pause motion" }).tap();
  assert.equal(await mobile.getByRole("button", { name: "Resume motion" }).getAttribute("aria-pressed"), "true");
  await mobile.waitForTimeout(360);
  const pausedFrames = Number(await mobileCanvas.getAttribute("data-render-frames"));
  await mobile.waitForTimeout(450);
  assert.ok(Number(await mobileCanvas.getAttribute("data-render-frames")) <= pausedFrames + 1, "Pause must stop the animation loop");
  for (let i = 0; i < chapters.length; i++) {
    await travel(mobile, i);
    await mobile.waitForTimeout(260);
    await snapshot(mobile, `mobile-${chapters[i]}`);
    report.scenes.mobile.chapters.push(await mobile.locator("[data-live-scene]").getAttribute("data-scene"));
  }
  await travel(mobile, 0);
  const turn = mobile.getByRole("button", { name: "Rotate campus" });
  const canvas = mobile.locator("canvas[data-live-scene]");
  const frameBeforeTurn = Number(await canvas.getAttribute("data-render-frames"));
  const modelCrop = { x: 30, y: 450, width: 330, height: 140 };
  const initialAngle = await mobile.screenshot({ clip: modelCrop, scale: "css" });
  await turn.tap();
  await mobile.waitForFunction(frame => Number(document.querySelector("canvas[data-live-scene]")?.dataset.renderFrames) > frame, frameBeforeTurn);
  assert.equal(await turn.getAttribute("aria-pressed"), "true");
  const alternateAngle = await mobile.screenshot({ clip: modelCrop, scale: "css" });
  assert.ok(!initialAngle.equals(alternateAngle), "Rotating must change the live model view");
  await snapshot(mobile, "mobile-campus-rotated");
  await turn.tap();
  await mobile.getByRole("combobox", { name: "Jump to a chapter" }).selectOption("explore");
  await mobile.waitForFunction(() => document.querySelector("[data-live-scene]")?.dataset.scene === "campus");
  await mobile.setViewportSize({ width: 844, height: 390 });
  await travel(mobile, 0);
  report.scenes.landscape = await live(mobile);
  for (const label of ["Resume motion", "Rotate campus"]) {
    const button = mobile.getByRole("button", { name: label });
    assert.ok(await button.evaluate(element => element.getBoundingClientRect().bottom <= innerHeight), label + " must fit in landscape");
  }
  await snapshot(mobile, "landscape-arrival");

  await mobile.locator("[data-live-scene]").evaluate(canvas => canvas.getContext("webgl2").getExtension("WEBGL_lose_context").loseContext());
  await mobile.locator('[data-world-status="still"]').waitFor();
  await travel(mobile, 5, { liveScene: false });
  await mobile.close();
  const fallback = await chrome.newPage({ ...devices["iPhone 13"], reducedMotion: "reduce" });
  await fallback.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === "webgl2" ? null : original.call(this, type, ...args);
    };
  });
  await visit(fallback, "/");
  await fallback.locator('[data-world-status="still"]').waitFor();
  assert.equal(await fallback.locator("[data-live-scene]").count(), 0);
  assert.equal(await fallback.getByRole("button", { name: "Pause motion" }).isDisabled(), true);
  const stillRotate = fallback.getByRole("button", { name: "Rotate campus" });
  await stillRotate.tap();
  const alternatePoster = fallback.locator('[data-poster-art="arrival-rotated"] .world-poster-active img');
  await alternatePoster.waitFor();
  assert.match(await alternatePoster.evaluate(async image => { await image.decode(); return image.currentSrc; }), /arrival-rotated-portrait\.webp$/);
  await snapshot(fallback, "mobile-campus-rotated-fallback");
  await stillRotate.tap();
  assert.equal(await fallback.getByRole("button", { name: "Try real-time 3D" }).isVisible(), true);
  assert.equal(await fallback.getByText("Still preview. Rotate campus switches views. There is no motion to pause.").isVisible(), true);
  const posters = [];
  for (let i = 0; i < chapters.length; i++) {
    await travel(fallback, i, { liveScene: false });
    await fallback.waitForTimeout(240);
    await snapshot(fallback, `fallback-mobile-${chapters[i]}`);
    posters.push(await fallback.locator(".world-poster-active img").evaluate(img => new URL(img.currentSrc).pathname));
  }
  assert.equal(new Set(posters).size, chapters.length);
  assert.ok(posters.every(src => src.endsWith("-portrait.webp")));
  await fallback.setViewportSize({ width: 320, height: 568 });
  await travel(fallback, 6, { liveScene: false });
  const curriculum = fallback.getByRole("link", { name: "Explore the curriculum" });
  await curriculum.click({ trial: true });
  const controlBottom = await fallback.locator(".world-stage-controls--mobile").evaluate(controls => controls.getBoundingClientRect().bottom);
  assert.ok(controlBottom <= 0, "Mobile controls must scroll out of later chapters");
  report.scenes.fallback = { mode: "still", webgl2: false, posters };
  report.functionality.push("Context loss recovery, 12 unique portrait fallback images on WebGL-disabled mobile, native chapter select");
  await fallback.close();
  await desktop.close();

  const routesPage = await chrome.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  for (const route of routes) {
    await visit(routesPage, route);
    await routesPage.addScriptTag({ content: axe.source });
    const audit = await routesPage.evaluate(() => window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] } }));
    report.accessibility[route] = audit.violations.map(item => ({ rule: item.id, nodes: item.nodes.map(node => node.target) }));
    if (route !== "/") await snapshot(routesPage, "route-" + route.slice(1));
  }
  for (const width of widths) {
    await routesPage.setViewportSize({ width, height: 830 });
    for (const route of ["/", "/campus", "/academics", "/admissions"]) await visit(routesPage, route);
  }
  await routesPage.setViewportSize({ width: 390, height: 844 });
  for (const route of ["/about","/campus","/academics","/achievements","/student-life","/admissions","/contact"]) {
    await visit(routesPage, route);
    await snapshot(routesPage, "route-mobile-" + route.slice(1));
  }
  await visit(routesPage, "/admissions?intent=visit");
  await routesPage.waitForFunction(() => document.querySelector('select[name="topic"]').value === "visit");
  await routesPage.getByRole("textbox", { name: "Your name (optional)" }).fill("Test Parent");
  await routesPage.getByRole("button", { name: "Prepare message" }).click();
  assert.match(decodeURIComponent(await routesPage.getByRole("link", { name: "Continue to WhatsApp" }).getAttribute("href")), /Campus visit.*Test Parent/s);
  assert.match(await routesPage.getByRole("link", { name: "Open email draft" }).getAttribute("href"), /^mailto:info@srichanukyaschool\.com/);
  await routesPage.setViewportSize({ width: 1440, height: 900 });
  await visit(routesPage, "/campus");
  await routesPage.getByRole("button", { name: "Launch 3D tour" }).click();
  await routesPage.getByRole("button", { name: "Reset view" }).waitFor();
  for (const button of await routesPage.getByRole("group", { name: "Campus landmarks" }).getByRole("button").all()) {
    await button.click();
    assert.equal(await button.getAttribute("aria-pressed"), "true");
  }
  report.functionality.push("All campus landmarks, admissions visit intent and prepared WhatsApp and email links");
  await routesPage.close();

  for (const label of ["desktop", "throttledMobile"]) {
    const phone = label !== "desktop";
    const page = await chrome.newPage(phone ? devices["Pixel 7"] : { viewport: { width: 1440, height: 900 } });
    await page.addInitScript(() => {
      const measure = window.__measure = { lcp: null, cls: 0 };
      new PerformanceObserver(list => { measure.lcp = list.getEntries().at(-1)?.startTime ?? null; }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver(list => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) measure.cls += entry.value; }).observe({ type: "layout-shift", buffered: true });
    });
    if (phone) {
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Network.enable");
      await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 93750 });
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    }
    await visit(page, "/");
    await live(page);
    report.metrics[label] = await page.evaluate(async () => {
      const canvas = document.querySelector("[data-live-scene]");
      const observedLiveMs = performance.now();
      const startFrames = Number(canvas.dataset.renderFrames);
      await new Promise(resolve => setTimeout(resolve, 1800));
      const now = performance.now();
      const assets = performance.getEntriesByType("resource");
      return {
        ...window.__measure, observedLiveMs: Math.round(observedLiveMs),
        observedDrawsPerSecond: Math.round((Number(canvas.dataset.renderFrames) - startFrames) * 10000 / (now-observedLiveMs)) / 10,
        initialJsTransferBytes: assets.filter(asset => /\.js($|\?)/.test(asset.name)).reduce((n, asset) => n + asset.transferSize, 0),
        posterTransferBytes: assets.find(asset => /\/visual-upgrade\/arrival.*webp/.test(asset.name))?.transferSize ?? 0,
      };
    });
    await page.close();
  }
  report.browsers.push("Chrome");
  if (process.env.SCS_RECORD !== "0") {
    const videoDir = await mkdtemp(join(tmpdir(), "chanukya-visual-"));
    const recording = await chrome.newContext({ viewport: { width: 1280, height: 800 }, recordVideo: { dir: videoDir, size: { width: 1280, height: 800 } } });
    const page = await recording.newPage();
    await visit(page, "/");
    await live(page);
    await page.waitForTimeout(1050);
    for (let i = 1; i < chapters.length; i++) {
      await travel(page, i, { smooth: true, progress: i === 2 ? .31 : 0 });
      await page.waitForTimeout(610);
    }
    const video = page.video();
    await recording.close();
    await video.saveAs(`${root}/scroll-through.webm`);
  }
} finally { await chrome.close(); }

for (const config of [
  { name: "Edge", engine: chromium, launch: { channel: "msedge" }, options: { viewport: { width: 1280, height: 850 } } },
  { name: "Firefox", engine: firefox, options: { viewport: { width: 1024, height: 900 } } },
  { name: "WebKit (iPhone emulation)", engine: webkit, options: devices["iPhone 13"] },
]) {
  if (!config.launch && !existsSync(config.engine.executablePath())) continue;
  const browser = await config.engine.launch(config.launch);
  try {
    const page = await browser.newPage({ ...config.options, reducedMotion: "reduce" });
    for (const route of ["/", "/campus", "/academics", "/admissions", "/contact"]) {
      await visit(page, route);
      if (route === "/" && config.engine === webkit) {
        const hasWebGL = await page.evaluate(() => {
          const gl = document.createElement("canvas").getContext("webgl2");
          if (!gl) return false;
          gl.getExtension("WEBGL_lose_context")?.loseContext();
          return true;
        });
        if (hasWebGL) {
          report.scenes.iphoneWebKit = await live(page);
          await page.getByRole("button", { name: "Rotate campus" }).tap();
          await snapshot(page, "iphone-webkit-live");
        }
      }
    }
    report.browsers.push(config.name);
  } finally { await browser.close(); }
}
const sitemap = await (await fetch(base + "/sitemap.xml")).text();
for (const route of routes.slice(1)) assert.ok(sitemap.includes(`https://www.srichanukyaschool.com${route}</loc>`), route);
assert.equal((await fetch(base + "/a-missing-page")).status, 404);
await writeFile(`${root}/verification.json`, JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(report, null, 2));
assert.equal(Object.values(report.accessibility).flat().length, 0, "Accessibility violations found");