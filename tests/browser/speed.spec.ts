import { expect, test } from "@playwright/test";

// Sizes don't depend on how busy the computer is, so they guard the loading time
// better than a stopwatch. docs/performance.md has the measured times.
test("a phone gets a small first screen", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  const kilobytes: Record<string, number> = { Script: 0, Image: 0 };
  const types = new Map<string, string>();
  const videos: string[] = [];
  cdp.on("Network.responseReceived", ({ requestId, type, response }) => {
    types.set(requestId, type);
    if (type === "Media") videos.push(new URL(response.url).pathname);
  });
  cdp.on("Network.dataReceived", ({ requestId, encodedDataLength }) => {
    const type = types.get(requestId)!;
    if (type in kilobytes) kilobytes[type] += encodedDataLength / 1024;
  });
  await page.goto("/");
  await page.waitForTimeout(3_000);

  // 149 KB when this was written. Next.js and React alone are 102.
  expect(kilobytes.Script).toBeLessThan(165);
  // The logos and the first posters. All nine posters in full size are 890 KB.
  expect(kilobytes.Image).toBeLessThan(200);
  expect(videos).toEqual([]);

  await page.getByRole("article", { name: "Go Listings API" }).scrollIntoViewIfNeeded();
  await expect.poll(() => videos).toContain("/video/phone/Go-Listings-API.mp4");
  expect(videos.filter((path) => !path.startsWith("/video/phone/"))).toEqual([]);
  await context.close();
});

test("clicking and typing answer within 200 ms on a CPU slowed four times", async ({ page }) => {
  await page.addInitScript(() => {
    (window as any).delays = [];
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as any[]) if (entry.interactionId) (window as any).delays.push(entry.duration);
    }).observe({ type: "event", durationThreshold: 16, buffered: true } as any);
  });
  await page.goto("/");
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.waitForTimeout(2_000);

  // The best of three rounds: another program can slow down one, a slow page all.
  const rounds: number[] = [];
  for (let round = 0; round < 3; round++) {
    await page.getByRole("button", { name: "Education" }).click();
    await page.getByRole("button", { name: "Experience" }).first().click();
    await page.getByLabel("Your question").pressSequentially("What has he built?", { delay: 30 });
    await page.waitForTimeout(500);
    rounds.push(await page.evaluate(() => Math.max(16, ...(window as any).delays.splice(0))));
  }
  expect(Math.min(...rounds)).toBeLessThan(200);
});

test("moving the mouse changes only the card under it", async ({ page }) => {
  await page.goto("/");
  const card = page.getByRole("article", { name: "ClariPet" });
  await card.scrollIntoViewIfNeeded();
  // The letters at the top have to be done.
  await page.waitForTimeout(2_000);
  await page.evaluate(() => {
    (window as any).changed = new Set();
    new MutationObserver((changes) => changes.forEach((change) => (window as any).changed.add(change.target)))
      .observe(document.querySelector("main")!, { subtree: true, attributes: true, childList: true, characterData: true });
  });
  const box = (await card.boundingBox())!;
  for (let i = 0; i < 20; i++) await page.mouse.move(box.x + 50 + i * 10, box.y + box.height - 100);
  expect(await page.evaluate(() => (window as any).changed.size)).toBe(1);
  const glow = card.locator("..");
  expect(await glow.evaluate((element) => element.style.getPropertyValue("--x"))).toMatch(/px$/);
});
