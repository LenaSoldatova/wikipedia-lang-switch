import { test, expect } from "@playwright/test";

test("auth: create storageState", async ({ page }) => {
  const username = process.env.WIKI_USERNAME ?? "";
  const password = process.env.WIKI_PASSWORD ?? "";

  expect(username).not.toBe("");
  expect(password).not.toBe("");

  await page.goto("https://en.wikipedia.org/wiki/Special:UserLogin", {
    waitUntil: "domcontentloaded",
  });

  await page.locator("input#wpName1").fill(username);
  await page.locator("input#wpPassword1").fill(password);

  await page.locator("button#wpLoginAttempt, input#wpLoginAttempt").click();

  await page.waitForURL(/https:\/\/en\.wikipedia\.org\/wiki\//, { timeout: 60_000 });

  await expect(
    page.locator("#vector-user-links-dropdown, #pt-userpage")
  ).toBeVisible({ timeout: 60_000 });

  await page.context().storageState({ path: "storageState.json" });
});