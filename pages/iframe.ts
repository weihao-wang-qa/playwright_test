import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import logger from "../utils/logger";

export class Iframe extends BasePage {
  private iFrameButton = this.getByRole("link", "iFrame Basics");
  private iFrameOfName = this.frameLocator('iframe[title="Embedded Form"]');
  private iFrameOfLetter = this.frameLocator(
    'iframe[title="Newsletter signup"]',
  );

  constructor(page: Page) {
    super(page);
  }

  async gotoIfame() {
    await this.navigateTo(
      "https://playwright-playground.com/dialogs/javascript",
    );
    await this.scrollIntoViewIfNeeded(this.iFrameButton);
    await this.click(this.iFrameButton);
  }

  async gotoIfameName() {
    await this.iFrameOfName.getByLabel("Name").fill("hell");
    await this.iFrameOfName.getByRole("button", { name: "Submit" }).click();
    const submitName = await this.iFrameOfName.getByRole("status").innerText();
    await this.assertEqual(submitName, "Hello, hell");
  }

  async gotoIfameLetter() {
    const emailFill = this.iFrameOfLetter.getByLabel("Email");
    await this.scrollIntoViewIfNeeded(emailFill);
    await this.fill(emailFill, "abc@gmail.com");
    await this.iFrameOfLetter
      .getByRole("checkbox", { name: "Weekly digest" })
      .check();
    await this.iFrameOfLetter
      .getByRole("button", { name: "Subscribe" })
      .click();
    const submitName = await this.iFrameOfLetter
      .getByRole("status")
      .innerText();
    await this.assertEqual(
      submitName,
      "Subscribed abc@gmail.com to the weekly digest",
    );
  }
}
