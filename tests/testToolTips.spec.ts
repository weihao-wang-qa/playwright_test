import { test } from "../fixtures/fixtures";
import { PageManager } from "../pages/pageManager";

test(`Tooltips CHeck`, async ({ page }) => {
  const pm = new PageManager(page);
  await test.step("Navigate to Tooltips", async () => {
    await pm.navigatePage.gotoTooltips();
  });

  await test.step(`Verify email fill`, async () => {
    await pm.tooltips.showTooltips(
      "This is a tooltip",
      "This is another tooltip",
    );
  });
});
