import { test, expect } from "@playwright/test";

type UiLang = "en" | "uk";

function pickTargetLang(currentLang: string | null): UiLang {
  if (currentLang === "uk") return "en";
  return "uk";
}

function labelForLang(lang: UiLang): string {
  return lang === "uk" ? "uk - українська" : "en - English";
}

test("Wikipedia: authorized user can switch UI language via Preferences", async ({ page }) => {
  await page.goto("/wiki/Main_Page");

  await test.step("Open Preferences (User profile tab)", async () => {    
    await page.locator("#vector-user-links-dropdown-checkbox").click();
    await page.locator("#pt-preferences a").click();
    await expect(page.locator("#firstHeading")).toBeVisible();
  });

  await test.step("Switch UI language and save", async () => {
    const currentLang = await page.locator("html").getAttribute("lang");
    const targetLang = pickTargetLang(currentLang);
    const targetLabel = labelForLang(targetLang);

    const languageSelect = page.locator('select[name="wplanguage"]');
    await languageSelect.selectOption(targetLabel, { force: true });
    
    const saveButton = page.getByRole("button", { name: /save|зберегти/i });
    await saveButton.scrollIntoViewIfNeeded();
    await expect(saveButton).toBeEnabled();
    await saveButton.click();
    await page.waitForLoadState("networkidle");

    await expect(page.locator("html")).toHaveAttribute("lang", targetLang);
  });
});