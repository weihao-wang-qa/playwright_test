import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import logger from "../utils/logger";

export class TextFields extends BasePage {
  private basicInput = this.page.getByLabel("Basic Input");

  private paste = this.page.getByRole("button", { name: "Paste" });

  private validEmail = this.page.getByTestId("email-validation");

  constructor(page: Page) {
    super(page);
  }

  async fillTextFields(email: string, isEmail: string) {
    // 输入文本

    await this.fill(this.basicInput, email);
    const inputEmail = await this.getInputValue(this.basicInput);
    logger.info(`inputEmail is : ${inputEmail}`);
    await this.assertEqual(inputEmail, email);

    //清除文本
    const clearButton = this.page.getByRole("button", { name: "Clear" });
    await this.click(clearButton);
    await this.page.waitForTimeout(100);
    const inputEmailAfterClear = await this.getInputValue(this.basicInput);
    logger.info(`inputEmailAfterClear is : ${inputEmailAfterClear}`);
    await this.assertEqual(inputEmailAfterClear, "");

    // 粘贴文本

    //await this.click(paste);
    //await this.page.waitForTimeout(1000);
    //const inputEmailAfterPaste = await this.getInputValue(basicInput);
    //await this.assertEqual(inputEmailAfterPaste, email);

    // 输入邮箱
    const emailInput = this.page.getByPlaceholder("Enter your email");
    await this.fill(emailInput, email);
    await this.page.waitForTimeout(100);

    const validMessage = await this.getInnerText(this.validEmail);
    logger.info(`validMessage is : ${validMessage}`);
    const validMsg = `Email valid: ${isEmail}`;
    await this.assertEqual(validMessage, validMsg);
  }
}
