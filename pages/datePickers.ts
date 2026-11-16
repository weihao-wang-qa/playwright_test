import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import logger from "../utils/logger";
import { CommonUtils } from "../utils/common";

export class DatePickers extends BasePage {
  // Locators
  private singleDatePicker = this.page.locator(".space-y-2").filter({
    has: this.page.getByRole("heading", { name: "Single Date Picker" }),
  });

  private singleDateSelect = this.singleDatePicker.getByRole("button", {
    name: "Pick a date",
  });

  private captionShow = this.page.locator(".rdp-month_caption");

  private moveOnButton = this.page.getByRole("button", {
    name: "Go to the Next Month",
  });

  private backButton = this.page.getByRole("button", {
    name: "Go to the Previous Month",
  });

  private dateDisplay = this.page.getByTestId("selected-date-display");

  private rangeDatePicker = this.page.locator(".space-y-2").filter({
    has: this.page.getByRole("heading", { name: "Date Range Picker" }),
  });

  private singleDateSelect = this.singleDatePicker.getByRole("button", {
    name: "Pick a date",
  });

  constructor(page: Page) {
    super(page);
  }

  // Actions
  async datePick(dateNeedToSelect: Date) {
    logger.info(`Select Date: ${Date}`);

    // Open dropdown
    await this.asserttoBeVisible(this.singleDateSelect);
    await this.click(this.singleDateSelect);

    let dateNow = await this.captionShow.innerText();
    const commonutils = new CommonUtils();
    let datediff = commonutils.compareMonth(dateNow, dateNeedToSelect);
    while (datediff !== 0) {
      if (datediff < 0) {
        await this.click(this.moveOnButton);
      } else {
        await this.click(this.backButton);
      }
      dateNow = await this.captionShow.innerText();
      datediff = commonutils.compareMonth(dateNow, dateNeedToSelect);
    }
    logger.info(dateNow);
    const iosDate = commonutils.toISODate(dateNeedToSelect);
    const dateLocator = this.page.locator(`[data-day=\"${iosDate}\"]`);
    await this.asserttoBeVisible(dateLocator);
    await this.click(dateLocator);
    await this.mouseClick(500, 700);
    await this.asserttoBeVisible(this.dateDisplay);
    const dateDis = await this.getInnerText(this.dateDisplay);
    const checkDate = commonutils.formatDate(dateNeedToSelect);
    const checkDateUse = `Selected date: ${checkDate}`;
    await this.assertEqual(dateDis, checkDateUse);
  }
}
