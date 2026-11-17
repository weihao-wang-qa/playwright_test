import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import logger from "../utils/logger";

export class DropdownMenu extends BasePage {
  // Locators
  private fruitSelect = this.getByRole("combobox", "Select a fruit");

  private selectedFruit = this.getByLocator("#fruit-select");

  constructor(page: Page) {
    super(page);
  }

  // Actions
  async dropdownMenu(fruit: string) {
    logger.info(`Select fruit: ${fruit}`);

    // Open dropdown
    await this.click(this.fruitSelect);

    // Select option
    const selectOption = this.getByRole("option", fruit);

    await this.asserttoBeVisible(selectOption);
    await this.click(selectOption);

    // Verify selected fruit
    await this.asserttoBeVisible(this.selectedFruit);

    const fruitName = await this.getTextContent(this.selectedFruit);

    logger.info(`Selected fruit: ${fruitName}`);

    await this.assertEqual(fruitName?.trim(), fruit);
  }
}
