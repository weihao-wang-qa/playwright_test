import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";

export class NavigatePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async gotoTextFields() {
    const textFields = this.page.getByText("Text Fields");
    await this.asserttoBeVisible(textFields);
    await textFields.scrollIntoViewIfNeeded();
    await this.click(textFields);
  }

  async gotoDropdownMenu() {
    const dropdownMenu = this.page.getByText("Dropdown Menus");
    await this.asserttoBeVisible(dropdownMenu);
    await dropdownMenu.scrollIntoViewIfNeeded();
    await this.click(dropdownMenu);
  }

  async gotoSliders() {
    const sliders = this.page.getByText("Sliders");
    await this.asserttoBeVisible(sliders);
    await sliders.scrollIntoViewIfNeeded();
    await this.click(sliders);
  }

  async gotoDatePicker() {
    const datePickers = this.page.getByText("Date Pickers");
    await this.asserttoBeVisible(datePickers);
    await datePickers.scrollIntoViewIfNeeded();
    await this.click(datePickers);
  }

  async gotoTables() {
    const Tables = this.page.getByText("Tables");
    await this.asserttoBeVisible(Tables);
    await Tables.scrollIntoViewIfNeeded();
    await this.click(Tables);
  }
}
