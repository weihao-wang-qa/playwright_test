import { test } from "../fixtures/uiFixtures";
import { PageManager } from "../pages/pageManager";
import type { EmailTestData } from "../data/dataType";
import emailTestData from "../data/textFields.json";
import logger from "../utils/logger";

const emailData: EmailTestData[] = emailTestData;

test.describe("Email Validation Tests", () => {
  emailData.forEach(({ email, expected }) => {
    test(`should validate email ${email}`, async ({ loggedInPage }) => {
      const pm = new PageManager(loggedInPage);
      await test.step("Navigate to TextFields", async () => {
        await pm.navigatePage.gotoTextFields();
      });

      await test.step(`Verify email fill: ${email}`, async () => {
        await pm.textFields.fillTextFields(email, expected);
      });
    });
  });
});
