import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import logger from "../utils/logger";

export class Dropdown extends BasePage {
  private dropDownButton = this.getByRole("link", "Dropdown");
  private countrySelecter = this.getByLabel("Select a country");
  private result1 = this.getByLocator(".result").nth(0);
  private languageSelecter = this.getByLabel("Languages you speak");
  private result2 = this.getByLocator(".result").nth(1);
  private result3 = this.getByLocator(".result").nth(2);
  private sizeSelecter = this.getByRole("button", "Choose a size");
  private largeOption = this.getByRole("option", "Large");

  constructor(page: Page) {
    super(page);
  }

  async gottoDropDown() {
    await this.navigateTo(
      "https://playwright-playground.com/dialogs/javascript",
    );
    await this.scrollIntoViewIfNeeded(this.dropDownButton);
    await this.click(this.dropDownButton);
  }

  async selectCountry() {
    await this.selectByText(this.countrySelecter, "Germany");
    const selectedCountry = await this.getInnerText(this.result1);
    logger.info(selectedCountry);
    const expected1 = "Selected country: Germany";
    await this.assertEqual(selectedCountry, expected1);
  }

  async selectLanguage() {
    await this.selectByValue(this.languageSelecter, "Spanish");
    const selectedLanguage = await this.getInnerText(this.result2);
    logger.info(selectedLanguage);
    const expected1 = "Selected languages: Spanish";
    await this.assertEqual(selectedLanguage, expected1);
  }

  async selectSize() {
    await this.click(this.sizeSelecter);
    await this.scrollIntoViewIfNeeded(this.largeOption);
    await this.click(this.largeOption);
    const selectedSize = await this.getInnerText(this.result3);
    logger.info(selectedSize);
    const expected1 = "Selected size: Large";
    await this.assertEqual(selectedSize, expected1);
  }
}
