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
}
