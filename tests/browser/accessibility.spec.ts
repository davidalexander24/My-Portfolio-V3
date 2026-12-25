import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const SIZES = { phone: { width: 390, height: 844 }, laptop: { width: 1440, height: 900 } };

// The assistant never leaves the test: no question reaches the server.
async function fakeAssistant(page: Page) {
  await page.route("**/api/chat", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    await route.fulfill({ json: { text: "He works with **Go** and [React](https://react.dev).\n\n- one\n- two", signature: "test" } });
  });
}

async function problems(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  return violations.map(({ id, impact, nodes }) => `${impact} ${id}: ${nodes.map((node) => node.target).join(", ")}`);
}

for (const [name, viewport] of Object.entries(SIZES)) {
  test(`axe finds nothing on a ${name}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await fakeAssistant(page);
    await page.goto("/");
    // The page fades in, and axe would measure the contrast of half-faded text.
    await page.waitForTimeout(2_000);
    expect(await problems(page)).toEqual([]);

    await page.getByRole("button", { name: "Education" }).click();
    await page.getByRole("button", { name: "Tech stack" }).click();
    await expect(page.getByRole("log").getByRole("link", { name: "React" })).toBeVisible();
    expect(await problems(page)).toEqual([]);
  });
}

test("the headings give the outline of the page", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/David Alexander,/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(["Tech Stack", "Projects", "Ask My AI Assistant"]);
  await expect(page.getByRole("main").getByRole("article")).toHaveCount(9);
});

test("a project is one short link, and the whole card opens it", async ({ page }) => {
  await page.goto("/");
  const card = page.getByRole("article", { name: "MicroDo" });
  const link = card.getByRole("link", { name: "MicroDo Visit Website", exact: true });
  await expect(link).toHaveAttribute("href", "https://micro-do.vercel.app/");

  await page.route("https://micro-do.vercel.app/", (route) => route.fulfill({ body: "opened" }));
  // Not on the link itself, but on the text below it.
  const summary = card.getByText("any step into smaller ones");
  await summary.scrollIntoViewIfNeeded();
  const box = (await summary.boundingBox())!;
  await page.mouse.click(box.x + 20, box.y + 10);
  await expect(page).toHaveURL("https://micro-do.vercel.app/");
});

test("the keyboard reaches everything, in the order of the page", async ({ page }) => {
  await page.goto("/");
  const names: string[] = [];
  for (let i = 0; i < 22; i++) {
    await page.keyboard.press("Tab");
    names.push(await page.evaluate(() => {
      const element = document.activeElement!;
      return element.getAttribute("aria-label") ?? element.textContent!;
    }));
  }
  expect(names).toEqual([
    "GitHub", "LinkedIn", "Instagram", "Experience", "Education", "Pause animations",
    "Go Listings API", "ClariPet", "Prime Capital Ledger", "AI Workflow Automation Tool", "Rimula Agents",
    "Teknik Charity Run", "EXERTION 2025", "MicroDo", "AstroDrill",
    "Conversation", "Experience", "Projects", "Tech stack", "Contact", "Your question",
    "davidalexander2411@gmail.com",
  ]);
});

// axe can't see this: the background used to lie over the footer, so its text was
// too dark and the mail address took no clicks. "trial" checks that nothing is on top.
test("the mail address can be clicked", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "davidalexander2411@gmail.com" }).click({ trial: true });
});

test("asking the assistant keeps the keyboard in the conversation", async ({ page }) => {
  await fakeAssistant(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Contact" }).press("Enter");
  await expect(page.getByRole("log")).toBeFocused();
  await expect(page.getByRole("log")).toContainText("He works with Go");

  const field = page.getByLabel("Your question");
  await field.fill("And before that?");
  await field.press("Enter");
  await expect(page.getByRole("log")).toContainText("is typing");
  await expect(field).toBeFocused();
});
