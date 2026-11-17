import { test } from "../fixtures/uiFixtures";
import { PageManager } from "../pages/pageManager";

test(`UploadFile CHeck`, async ({ loggedInPage }) => {
  const pm = new PageManager(loggedInPage);
  await test.step("Navigate to UploadFile", async () => {
    await pm.navigatePage.gotoFileUpload();
  });

  await test.step(`Verify Upload File`, async () => {
    await pm.fIleUpload.uploadFile("Upload completed successfully!");
  });
});
