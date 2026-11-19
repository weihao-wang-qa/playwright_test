import { test, expect } from "../fixtures/fixtures";

test("restores login state", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Welcome to UPEX DOJO")).toBeVisible();
});
