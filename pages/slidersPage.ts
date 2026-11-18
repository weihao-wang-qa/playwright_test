import { BasePage } from "../base/basePage";
import { Locator, type Page } from "@playwright/test";
import logger from "../utils/logger";

export class Sliders extends BasePage {
  // Locators
  private singleValueSliders = this.getByLocator("#single-slider");
  private singleCurrentValue = this.getByTestId(
    "single-slider-section",
  ).locator(".mt-2");

  private rangeValueSliders = this.getByLocator("#range-slider");
  private maximumSlider = this.getByRole("slider", "Maximum");
  private minimumSlider = this.getByRole("slider", "Minimum");
  private rangeCurrentValue = this.getByTestId("range-slider-section").locator(
    ".mt-2",
  );

  constructor(page: Page) {
    super(page);
  }

  // Actions
  private async moveSlider(slider: Locator, originX: number, offectX: number) {
    const box = await this.boundingBox(slider);
    if (!box) {
      throw new Error("Slider bounding box not found");
    }

    const x = originX;
    const y = box.y + box.height / 2;
    await this.mouseMove(x, y);
    await this.mouseDown();
    await this.mouseMove(x + offectX, y);
    await this.mouseUp();
  }

  async testSingleValueSliders(offectX: number, value: string) {
    await this.moveSlider(this.singleValueSliders, 175, offectX);
    await this.asserttoBeVisible(this.singleCurrentValue);
    const currentValue = await this.getInnerText(this.singleCurrentValue);
    const expectedValue = `Current value: ${value}`;
    await this.assertEqual(currentValue, expectedValue);
  }

  async testRangeValueSliders(
    min: number,
    max: number,
    valueMin: string,
    valueMax: string,
  ) {
    // need to
    await this.moveSlider(this.maximumSlider, 175, max);
    await this.moveSlider(this.minimumSlider, 0, min);

    await this.asserttoBeVisible(this.rangeCurrentValue);
    const currentValue = await this.getInnerText(this.rangeCurrentValue);
    const expectedValue = `Current value: ${valueMin}-${valueMax}`;
    await this.assertEqual(currentValue, expectedValue);
  }
}
