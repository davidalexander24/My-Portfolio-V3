// Measures a running production build the way docs/performance.md reports it.
//
//   npm run build && npm start
//   npm run measure -- http://localhost:3000 [http://localhost:3001 ...]
//
// With two builds it measures them in turns. One after the other is not fair: a
// laptop that is busy for a minute moved the LCP by 300 ms. RUNS and PARTS
// (load, use, scroll, idle) can be set in the environment.
//
// It drives the installed Chrome, because the Chromium that Playwright downloads
// can't decode the MP4 videos. Only "idle" uses that one (npx playwright install
// chromium), because it always runs at 60 frames a second, like most screens. Every
// number is the median of the runs.
import { chromium } from "@playwright/test";

const urls = process.argv.length > 2 ? process.argv.slice(2) : ["http://localhost:3000"];
const runs = Number(process.env.RUNS ?? 5);
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const LAPTOP = { viewport: { width: 1440, height: 900 } };

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const median = (numbers) => [...numbers].sort((a, b) => a - b)[Math.floor(numbers.length / 2)];

async function open(browser, device, { cpu = 1, slowNetwork = false } = {}) {
  const context = await browser.newContext(device);
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Performance.enable");
  await cdp.send("Network.enable");
  if (cpu > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpu });
  // The same "slow 4G" that Lighthouse uses.
  if (slowNetwork) {
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false, latency: 150, downloadThroughput: 1_638_400 / 8, uploadThroughput: 750_000 / 8,
    });
  }
  const kilobytes = { Script: 0, Image: 0, Media: 0, all: 0 };
  const types = new Map();
  cdp.on("Network.responseReceived", (event) => types.set(event.requestId, event.type));
  cdp.on("Network.dataReceived", (event) => {
    const size = event.encodedDataLength / 1024;
    kilobytes.all += size;
    const type = types.get(event.requestId);
    if (type in kilobytes) kilobytes[type] += size;
  });
  await page.addInitScript(() => {
    window.seen = { lcp: 0, cls: 0, blocked: 0, events: [] };
    new PerformanceObserver((list) => list.getEntries().forEach((entry) => {
      window.seen.lcp = entry.startTime;
    })).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => list.getEntries().forEach((entry) => {
      if (!entry.hadRecentInput) window.seen.cls += entry.value;
    })).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((list) => list.getEntries().forEach((entry) => {
      window.seen.blocked += Math.max(0, entry.duration - 50);
    })).observe({ type: "longtask", buffered: true });
    new PerformanceObserver((list) => list.getEntries().forEach((entry) => {
      if (entry.interactionId) window.seen.events.push(entry.duration);
    })).observe({ type: "event", durationThreshold: 16, buffered: true });
  });
  const busy = async () => {
    const { metrics } = await cdp.send("Performance.getMetrics");
    return metrics.find((metric) => metric.name === "TaskDuration").value * 1000;
  };
  // The longest interaction since the last call. The API leaves out anything under 16 ms.
  const slowest = async () => {
    await sleep(400);
    return page.evaluate(() => Math.max(16, ...window.seen.events.splice(0)));
  };
  return { context, page, kilobytes, busy, slowest };
}

async function phoneLoad(browser, url) {
  const { context, page, kilobytes } = await open(browser, PHONE, { cpu: 4, slowNetwork: true });
  await page.goto(url, { waitUntil: "commit" });
  await sleep(12_000);
  const seen = await page.evaluate(() => window.seen);
  const font = await page.evaluate(() => performance.getEntriesByType("resource").find(({ name }) => name.endsWith(".woff2")).responseEnd);
  const result = {
    "phone: LCP, ms": seen.lcp,
    "phone: text in its real font, ms": font,
    "phone: layout shift": seen.cls,
    "phone: main thread blocked, ms": seen.blocked,
    "phone: script, KB": kilobytes.Script,
    "phone: images, KB": kilobytes.Image,
    "phone: everything before scrolling, KB": kilobytes.all,
  };
  await context.close();
  return result;
}

async function laptopUse(browser, url) {
  const { context, page, busy, slowest } = await open(browser, LAPTOP, { cpu: 4 });
  await page.goto(url, { waitUntil: "load" });
  await sleep(4_000);
  await page.getByText("Education", { exact: true }).click();
  const tab = await slowest();

  // The mouse crosses the first two project cards.
  await page.getByText("Prime Capital Ledger", { exact: true }).scrollIntoViewIfNeeded();
  await sleep(2_500);
  const idleStart = await busy();
  await sleep(2_000);
  const idle = (await busy() - idleStart) / 2_000;
  const moves = 120;
  const started = Date.now();
  const moveStart = await busy();
  for (let i = 0; i < moves; i++) await page.mouse.move(400 + i * 5, 200 + i * 4);
  const move = (await busy() - moveStart - idle * (Date.now() - started)) / moves;

  const input = page.getByPlaceholder("Ask a question...");
  await input.scrollIntoViewIfNeeded();
  await sleep(1_500);
  await input.click();
  await page.keyboard.type("What has he built?", { delay: 60 });
  const typing = await slowest();
  await context.close();
  return {
    "laptop, CPU / 4: slowest interaction, tab click, ms": tab,
    "laptop, CPU / 4: slowest interaction, typing, ms": typing,
    "laptop, CPU / 4: main thread work per mouse move, ms": Math.max(0, move),
  };
}

async function phoneScroll(browser, url) {
  const { context, page, kilobytes } = await open(browser, PHONE);
  await page.goto(url, { waitUntil: "load" });
  // Half a screen every 0.4 seconds, down to the end.
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 420) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await sleep(400);
  }
  await sleep(1_000);
  const playing = await page.evaluate(() => [...document.querySelectorAll("video")].filter((video) => !video.paused).length);
  await context.close();
  return { "phone: video after scrolling to the end, MB": kilobytes.Media / 1024, "phone: videos still playing at the end": playing };
}

// What the page costs while nobody touches it. The processor is not slowed here:
// Chrome's slowdown makes a 26 ms timer take about 90, on an empty page too, and
// the background would be drawn 13 times a second instead of 30.
async function idle(_, url) {
  const browser = await chromium.launch({ args: ["--enable-gpu", "--ignore-gpu-blocklist"] });
  const { page, busy } = await open(browser, PHONE);
  await page.addInitScript(() => {
    const draw = WebGL2RenderingContext.prototype.drawArrays;
    window.drawn = 0;
    WebGL2RenderingContext.prototype.drawArrays = function (...args) {
      window.drawn += 1;
      return draw.apply(this, args);
    };
  });
  await page.goto(url, { waitUntil: "load" });
  await sleep(4_000);
  const [drawn, before] = [await page.evaluate(() => window.drawn), await busy()];
  await sleep(4_000);
  const result = {
    "idle, 60 Hz screen: main thread busy, %": (await busy() - before) / 40,
    "idle, 60 Hz screen: background drawn, times a second": (await page.evaluate(() => window.drawn) - drawn) / 4,
  };
  await browser.close();
  return result;
}

const wanted = { load: phoneLoad, use: laptopUse, scroll: phoneScroll, idle };
const parts = (process.env.PARTS ?? "load,use,scroll,idle").split(",");
const browser = await chromium.launch({ channel: "chrome", headless: true });
const table = {};
for (let run = 0; run < runs; run++) {
  for (const part of parts) {
    for (const url of urls) {
      for (const [name, value] of Object.entries(await wanted[part](browser, url))) {
        ((table[name] ??= {})[url] ??= []).push(value);
      }
    }
  }
}
await browser.close();
for (const [name, builds] of Object.entries(table)) {
  console.log(name);
  for (const [url, values] of Object.entries(builds)) {
    const [middle, ...all] = [median(values), ...values].map((value) => String(+value.toFixed(3)));
    console.log(`  ${url}  ${middle.padStart(8)}   (${all.join(", ")})`);
  }
}
