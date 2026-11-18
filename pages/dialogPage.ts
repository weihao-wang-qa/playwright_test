import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import logger from "../utils/logger";

export class Dialog extends BasePage {
  private dialogButton = this.getByRole("link", "JavaScript Dialogs");
  private alertButton = this.getByRole("button", "Alert");
  private confirmButton = this.getByRole("button", "Confirm");
  private promptButton = this.getByRole("button", "Prompt");
  private status1 = this.getByRole("status").nth(0);
  private status2 = this.getByRole("status").nth(1);
  private status3 = this.getByRole("status").nth(2);
  private reportDeleteButton = this.filterByText(
    this.getByLocator(".file-row"),
    "report.pdf",
  ).getByRole("button");
  private deleteAccountButton = this.getByRole("button", "Delete account");

  constructor(page: Page) {
    super(page);
  }
  async gottoDialog() {
    await this.navigateTo(
      "https://playwright-playground.com/dialogs/javascript",
    );
    await this.scrollIntoViewIfNeeded(this.dialogButton);
    await this.click(this.dialogButton);
  }

  async clickAlertButton() {
    const dialogMsg = await this.acceptDialogAndGetMessage(() =>
      this.click(this.alertButton),
    );
    const statusMsg = await this.getInnerText(this.status1);
    await this.assertEqual(statusMsg, "Alert was displayed");
    logger.info(dialogMsg);
  }

  async clickConfirmButton() {
    const dialogDismissMsg = await this.dismissDialogAndGetMessage(() =>
      this.click(this.confirmButton),
    );
    const statusMsg2 = await this.getInnerText(this.status1);
    await this.assertEqual(statusMsg2, "Confirm dismissed");
    logger.info(dialogDismissMsg);
  }

  async clickPromptButton() {
    const dialogSendMsg = await this.sendDialogTextAndGetMessage(
      () => this.click(this.promptButton),
      "testMsg",
    );
    const statusMsg2 = await this.getInnerText(this.status1);
    await this.assertEqual(statusMsg2, "Hello, testMsg");
    logger.info(dialogSendMsg);
  }

  async deleteReport() {
    await this.scrollIntoViewIfNeeded(this.reportDeleteButton);
    const dialogMsg4 = await this.acceptDialogAndGetMessage(() =>
      this.click(this.reportDeleteButton),
    );
    await this.asserttoBeHidden(this.reportDeleteButton);
    const statusMsg = await this.getInnerText(this.status2);
    await this.assertEqual(statusMsg, "report.pdf deleted");
    logger.info(dialogMsg4);
  }

  async deleteAccount() {
    await this.scrollIntoViewIfNeeded(this.deleteAccountButton);
    const [dialogMsg6, dialogMsg7] = await this.acceptThenSendDialogText(
      () => this.click(this.deleteAccountButton),
      "DELETE",
    );
    const statusMsg = await this.getInnerText(this.status3);
    await this.assertEqual(statusMsg, "Account deleted");
    logger.info(dialogMsg6);
    logger.info(dialogMsg7);
  }

  private async acceptThenSendDialogText(
    trigger: () => Promise<void>,
    text: string,
  ): Promise<[string, string]> {
    const firstDialogPromise = this.page.waitForEvent("dialog");

    const triggerPromise = trigger();

    const firstDialog = await firstDialogPromise;
    const firstMessage = firstDialog.message();

    // 必须在处理第一个弹窗前，开始等待第二个弹窗
    const secondDialogPromise = this.page.waitForEvent("dialog");

    await firstDialog.accept();

    const secondDialog = await secondDialogPromise;
    const secondMessage = secondDialog.message();

    await secondDialog.accept(text);

    await triggerPromise;

    return [firstMessage, secondMessage];
  }
}
