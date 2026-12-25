import { expect, test, type Page } from "@playwright/test";

const playing = (page: Page) =>
  page.evaluate(() => [...document.querySelectorAll("video")].filter((video) => !video.paused).length);

// How often the background is drawn in a second.
async function countDrawing(page: Page) {
  await page.addInitScript(() => {
    const draw = WebGL2RenderingContext.prototype.drawArrays;
    (window as any).drawn = 0;
    WebGL2RenderingContext.prototype.drawArrays = function (...args) {
      (window as any).drawn += 1;
      return draw.apply(this, args);
    };
  });
}
async function drawnInASecond(page: Page) {
  const before = await page.evaluate(() => (window as any).drawn);
  await page.waitForTimeout(1_000);
  return (await page.evaluate(() => (window as any).drawn)) - before;
}

test("the switch stops the videos and the background, and starts them again", async ({ page }) => {
  await countDrawing(page);
  await page.goto("/");
  await page.getByRole("article", { name: "ClariPet" }).scrollIntoViewIfNeeded();
  await expect.poll(() => playing(page)).toBeGreaterThan(0);
  await expect.poll(() => drawnInASecond(page)).toBeGreaterThan(5);

  await page.getByRole("button", { name: "Pause animations" }).last().click();
  await expect.poll(() => playing(page)).toBe(0);
  expect(await drawnInASecond(page)).toBe(0);

  await page.getByRole("button", { name: "Play animations" }).last().click();
  await expect.poll(() => playing(page)).toBeGreaterThan(0);
  expect(await drawnInASecond(page)).toBeGreaterThan(5);
});

test("videos far from the screen don't play", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("article", { name: "Go Listings API" }).scrollIntoViewIfNeeded();
  await expect.poll(() => playing(page)).toBeGreaterThan(0);
  await page.getByLabel("Your question").scrollIntoViewIfNeeded();
  await expect.poll(() => playing(page)).toBeLessThan(2);
});

test("with reduced motion nothing moves until the visitor asks for it", async ({ page }) => {
  await countDrawing(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Play animations" })).toHaveCount(2);
  await page.getByRole("article", { name: "ClariPet" }).scrollIntoViewIfNeeded();
  await page.waitForTimeout(1_000);
  expect(await playing(page)).toBe(0);
  expect(await drawnInASecond(page)).toBe(0);
  // The background is there, it only stands still.
  expect(await page.evaluate(() => (window as any).drawn)).toBeGreaterThan(0);

  await page.getByRole("button", { name: "Play animations" }).last().click();
  await expect.poll(() => playing(page)).toBeGreaterThan(0);
});

test("the page works without WebGL", async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto("/");
  await page.waitForTimeout(1_000);
  await page.getByRole("button", { name: "Education" }).click();
  await expect(page.getByText("SMA Tunas Bangsa")).toBeVisible();
});
