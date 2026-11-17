import { test } from "../fixtures/uiFixtures";
import { PageManager } from "../pages/pageManager";

test(`DownloadFile CHeck`, async ({ loggedInPage }) => {
  const pm = new PageManager(loggedInPage);
  await test.step("Navigate to DownloadFile", async () => {
    await pm.navigatePage.gotoFileDownload();
  });

  await test.step(`Verify Download File`, async () => {
    await pm.fileDownload.downloadFile("test-file", "cursos-blackhole.png");
  });
});
