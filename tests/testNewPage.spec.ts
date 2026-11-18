import { test } from "@playwright/test";
import { PageManager } from "../pages/pageManager";

test(`NewPage Check`, async ({ page }) => {
  const pm = new PageManager(page);
  await test.step("Navigate to newPage", async () => {
    await pm.newPage.gotoNewPage();
  });

  await test.step(`Verify openHelpArticle`, async () => {
    await pm.newPage.openHelpArticle();
  });

  await test.step(`Verify preview`, async () => {
    await pm.newPage.preview();
  });

  await test.step(`Verify signIn`, async () => {
    await pm.newPage.signIn();
  });
});
