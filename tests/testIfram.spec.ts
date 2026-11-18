import { test } from "@playwright/test";
import { PageManager } from "../pages/pageManager";

test(`Iframe Check`, async ({ page }) => {
  const pm = new PageManager(page);
  await test.step("Navigate to iframe", async () => {
    await pm.iframe.gotoIfame();
  });

  await test.step(`Verify submit name`, async () => {
    await pm.iframe.gotoIfameName();
  });

  await test.step(`Verify subscribe letter`, async () => {
    await pm.iframe.gotoIfameLetter();
  });
});
