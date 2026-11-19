import { test } from "../fixtures/fixtures";
import { PageManager } from "../pages/pageManager";
import type { EmailTestData } from "../data/dataType";
import emailTestData from "../data/textFields.json";

const emailData: EmailTestData[] = emailTestData;

test.describe("Email Validation Tests", () => {
  emailData.forEach(({ email, expected }) => {
    test(`should validate email ${email}`, async ({ page }) => {
      const pm = new PageManager(page);
      await test.step("Navigate to TextFields", async () => {
        await pm.navigatePage.gotoTextFields();
      });

      await test.step(`Verify email fill: ${email}`, async () => {
        await pm.textFields.fillTextFields(email, expected);
      });
    });
  });
});
