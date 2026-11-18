import { test } from "@playwright/test";
import { PageManager } from "../pages/pageManager";

test(`Dialog CHeck`, async ({ page }) => {
  const pm = new PageManager(page);
  await test.step("Navigate to Dialog", async () => {
    await pm.dialog.gottoDialog();
  });

  await test.step(`Verify acceptDialog`, async () => {
    await pm.dialog.clickAlertButton();
  });

  await test.step(`Verify dismissDialog`, async () => {
    await pm.dialog.clickConfirmButton();
  });

  await test.step(`Verify sendDialogMsg`, async () => {
    await pm.dialog.clickPromptButton();
  });

  await test.step(`Verify deleteReport`, async () => {
    await pm.dialog.deleteReport();
  });

  await test.step(`Verify deleteAccount`, async () => {
    await pm.dialog.deleteAccount();
  });
});
