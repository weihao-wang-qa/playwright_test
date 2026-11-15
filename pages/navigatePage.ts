import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";

export class NavigatePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async gotoTextFields() {
    const locator = this.page.getByText("Text Fields");
    await this.click(locator);
  }
}
