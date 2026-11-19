import { test } from "../fixtures/fixtures";
import { PageManager } from "../pages/pageManager";

test(`UploadFile CHeck`, async ({ page }) => {
  const pm = new PageManager(page);
  await test.step("Navigate to UploadFile", async () => {
    await pm.navigatePage.gotoFileUpload();
  });

  await test.step(`Verify Upload File`, async () => {
    await pm.fIleUpload.uploadFile("Upload completed successfully!");
  });
});
