import { test, expect } from "../fixtures/uiFixtures";
import { PageManager } from "../pages/pageManager";
import type { EmailTestData } from "../data/dataType";
import emailTestData from "../data/textFields.json";
import logger from "../utils/logger";

const emailData: EmailTestData[] = emailTestData;

test.describe("Email Validation Tests", () => {
  emailData.forEach(({ email, expected }) => {
    test(`should validate email ${email}`, async ({ loggedInPage }) => {
      logger.info(`========== ${email} Test Started ==========`);
      logger.info(`Scenario: Email validation ${email}`);
      const pm = new PageManager(loggedInPage);
      await pm.testNavigatePage().gotoTextFields();
      await pm.testTextField().fillTextFields(email, expected);
      logger.info(`========== ${email} Test Completed ==========`);
    });
  });
});
