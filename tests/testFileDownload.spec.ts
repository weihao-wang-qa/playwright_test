import { test } from "../fixtures/fixtures";
import { PageManager } from "../pages/pageManager";

test(`DownloadFile CHeck`, async ({ page }) => {
  const pm = new PageManager(page);
  await test.step("Navigate to DownloadFile", async () => {
    await pm.navigatePage.gotoFileDownload();
  });

  await test.step(`Verify Download File`, async () => {
    await pm.fileDownload.downloadFile("test-file", "cursos-blackhole.png");
  });
});
