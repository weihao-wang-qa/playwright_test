import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";

export class NavigatePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async gotoTextFields() {
    const textFields = this.getByText("Text Fields");
    await this.asserttoBeVisible(textFields);
    await textFields.scrollIntoViewIfNeeded();
    await this.click(textFields);
  }

  async gotoDropdownMenu() {
    const dropdownMenu = this.getByText("Dropdown Menus");
    await this.asserttoBeVisible(dropdownMenu);
    await dropdownMenu.scrollIntoViewIfNeeded();
    await this.click(dropdownMenu);
  }

  async gotoSliders() {
    const sliders = this.getByText("Sliders");
    await this.asserttoBeVisible(sliders);
    await sliders.scrollIntoViewIfNeeded();
    await this.click(sliders);
  }

  async gotoDatePicker() {
    const datePickers = this.getByText("Date Pickers");
    await this.asserttoBeVisible(datePickers);
    await datePickers.scrollIntoViewIfNeeded();
    await this.click(datePickers);
  }

  async gotoTables() {
    const Tables = this.getByText("Tables");
    await this.asserttoBeVisible(Tables);
    await Tables.scrollIntoViewIfNeeded();
    await this.click(Tables);
  }

  async gotoTooltips() {
    const Tooltips = this.getByText("Tooltips");
    await this.asserttoBeVisible(Tooltips);
    await Tooltips.scrollIntoViewIfNeeded();
    await this.click(Tooltips);
  }

  async gotoFileUpload() {
    const fileUploads = this.getByText("File Uploads");
    await this.asserttoBeVisible(fileUploads);
    await fileUploads.scrollIntoViewIfNeeded();
    await this.click(fileUploads);
  }

  async gotoFileDownload() {
    const fileDownloads = this.getByText("File Downloads");
    await this.asserttoBeVisible(fileDownloads);
    await fileDownloads.scrollIntoViewIfNeeded();
    await this.click(fileDownloads);
  }
}
