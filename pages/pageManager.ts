import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import { TextFields } from "../pages/testFields";
import { NavigatePage } from "../pages/navigatePage";

export class PageManager {
  readonly textFields: TextFields;
  readonly navigatePage: NavigatePage;

  constructor(page: Page) {
    this.textFields = new TextFields(page);
    this.navigatePage = new NavigatePage(page);
  }

  testTextField() {
    return this.textFields;
  }

  testNavigatePage() {
    return this.navigatePage;
  }
}
