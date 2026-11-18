import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import logger from "../utils/logger";

export class Tooltips extends BasePage {
  private hoverMeButton = this.getByRole("button", "Hover me");
  private andMeButton = this.getByRole("button", "And me");

  private tooltip = this.getByRole("tooltip");

  constructor(page: Page) {
    super(page);
  }

  async showTooltips(toolText1: string, toolText2: string) {
    // 输入文本
    await this.waitForTimeout(2000);
    logger.info("-----hover me button-----");
    console.log(await this.hoverMeButton.count());
    await this.hover(this.hoverMeButton);
    await this.waitForTimeout(2000);
    const tooltipText = await this.getTextContent(this.tooltip);
    await this.asserttoBeVisible(this.tooltip);
    await this.assertEqual(tooltipText, toolText1);
    logger.info("-----click 0 0-----");
    await this.mouseMove(0, 0);
    await this.mouseClick(0, 0);
    await this.waitForTimeout(1000);
    await this.asserttoBeHidden(this.tooltip);
    logger.info("-----hover and me button-----");
    await this.hover(this.andMeButton);
    await this.waitForTimeout(1000);
    const tooltipText2 = await this.getTextContent(this.tooltip);
    await this.assertEqual(tooltipText2, toolText2);
  }
}
