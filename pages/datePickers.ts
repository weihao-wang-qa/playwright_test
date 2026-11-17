import { BasePage } from "../base/basePage";
import { Locator, type Page } from "@playwright/test";
import logger from "../utils/logger";
import { CommonUtils } from "../utils/common";

export class DatePickers extends BasePage {
  // Locators
  private singleDatePicker1 = this.getByLocator(".space-y-2");
  private singleDatePick = this.getByRole("heading", "Single Date Picker");
  private singleDatePicker = this.filterByLocator(
    this.singleDatePicker1,
    this.singleDatePick,
  );

  private singleDateSelect = this.singleDatePicker.getByRole("button", {
    name: "Pick a date",
  });

  private captionShow = this.getByLocator(".rdp-month_caption");

  private moveOnButton = this.getByRole("button", "Go to the Next Month");

  private backButton = this.getByRole("button", "Go to the Previous Month");

  private dateDisplay = this.getByTestId("selected-date-display");

  private rangeDatePicker1 = this.getByLocator(".space-y-2");

  private rangeDatePicker = this.filterByLocator(
    this.rangeDatePicker1,
    this.getByRole("heading", "Date Range Picker"),
  );

  private rangeDateSelect = this.rangeDatePicker.getByLabel(
    "Select a date range",
  );

  private rangeDateDisplay = this.getByTestId("selected-date-range-display");

  private dateTable = this.getByLocator(".rdp-month_grid");

  constructor(page: Page) {
    super(page);
  }

  // Actions
  async datePick(dateNeedToSelect: Date) {
    logger.info(`Select Date: ${dateNeedToSelect}`);

    // Open dropdown
    await this.asserttoBeVisible(this.singleDateSelect);
    await this.click(this.singleDateSelect);

    const commonutils = new CommonUtils();

    await this.baseDateCheck(
      dateNeedToSelect,
      this.moveOnButton,
      this.backButton,
      this.captionShow,
      commonutils,
    );
    const iosDate = commonutils.toISODate(dateNeedToSelect);
    const dateLocator = this.getByLocator(`[data-day=\"${iosDate}\"]`);
    await this.asserttoBeVisible(dateLocator);
    await this.click(dateLocator);
    await this.mouseClick(500, 700);
    await this.asserttoBeVisible(this.dateDisplay);
    const dateDis = await this.getInnerText(this.dateDisplay);
    const checkDate = commonutils.formatDate(dateNeedToSelect);
    const checkDateUse = `Selected date: ${checkDate}`;
    await this.assertEqual(dateDis, checkDateUse);
  }

  async rangeDatePick(startDate: Date, endDate: Date) {
    logger.info(`Select start Date: ${startDate}, end Date:${endDate}`);

    // Open dropdown
    await this.asserttoBeVisible(this.rangeDateSelect);
    await this.click(this.rangeDateSelect);

    const commonutils = new CommonUtils();
    await this.baseDateCheck(
      startDate,
      this.moveOnButton,
      this.backButton,
      this.captionShow.nth(0),
      commonutils,
    );
    const iosStartDate = commonutils.toISODate(startDate);
    const iosEndDate = commonutils.toISODate(endDate);
    const dateStartLocator = this.dateTable
      .nth(0)
      .locator(`[data-day=\"${iosStartDate}\"]`);
    const dateEndLocator = this.dateTable
      .nth(1)
      .locator(`[data-day=\"${iosEndDate}\"]`);
    await this.asserttoBeVisible(dateStartLocator);
    await this.asserttoBeVisible(dateEndLocator);
    await this.click(dateStartLocator);
    await this.click(dateEndLocator);
    await this.mouseClick(500, 700);
    await this.asserttoBeVisible(this.rangeDateDisplay);
    const dateDis = await this.getInnerText(this.rangeDateDisplay);
    const checkStartDate = commonutils.formatDate(startDate);
    const checkEndDate = commonutils.formatDate(endDate);
    const today = commonutils.formatDate(new Date());
    //Selected range: November 17th, 2026 - May 9th, 2027
    const checkDateUse = `Selected range: ${today} - ${checkEndDate}`;
    await this.assertEqual(dateDis, checkDateUse);
  }

  async baseDateCheck(
    dateNeedToSelect: Date,
    moveOnButton: Locator,
    backButton: Locator,
    caption: Locator,
    commonutils: CommonUtils,
  ) {
    let dateGet = await caption.innerText();
    let datediff = commonutils.compareMonth(dateGet, dateNeedToSelect);
    while (datediff !== 0) {
      if (datediff < 0) {
        await this.click(moveOnButton);
      } else {
        await this.click(backButton);
      }
      dateGet = await caption.innerText();
      datediff = commonutils.compareMonth(dateGet, dateNeedToSelect);
    }
  }
}
