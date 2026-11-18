import { test } from "@playwright/test";
import { PageManager } from "../pages/pageManager";

test(`Select CHeck`, async ({ page }) => {
  const pm = new PageManager(page);
  await test.step("Navigate to dropdown", async () => {
    await pm.dropdown.gottoDropDown();
  });

  await test.step(`Verify country selecting`, async () => {
    await pm.dropdown.selectCountry();
  });

  await test.step(`Verify language selecting`, async () => {
    await pm.dropdown.selectLanguage();
  });

  await test.step(`Verify Size selecting`, async () => {
    await pm.dropdown.selectSize();
  });
});
