import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import logger from "../utils/logger";

export class TextFields extends BasePage {
  private basicInput = this.getByLabel("Basic Input");

  private paste = this.getByRole("button", "Paste");

  private validEmail = this.getByTestId("email-validation");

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
    const clearButton = this.getByRole("button", "Clear");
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
    const emailInput = this.getByPlaceHolder("Enter your email");
    await this.fill(emailInput, email);
    await this.waitForTimeout(100);

    const validMessage = await this.getInnerText(this.validEmail);
    logger.info(`validMessage is : ${validMessage}`);
    const validMsg = `Email valid: ${isEmail}`;
    await this.assertEqual(validMessage, validMsg);
  }
}
