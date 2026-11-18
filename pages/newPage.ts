import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import logger from "../utils/logger";

export class NewPage extends BasePage {
  private windowsnButton = this.getByRole("link", "Tabs & Windows");
  private helpArticleButton = this.getByRole("link", "Open help article");
  private priviewButton = this.getByRole("button", "Open preview window");
  private signInButton = this.getByRole("button", "Sign in with Acme ID");
  private status = this.page.getByRole("status");

  constructor(page: Page) {
    super(page);
  }

  async gotoNewPage() {
    await this.navigateTo(
      "https://playwright-playground.com/dialogs/javascript",
    );
    await this.scrollIntoViewIfNeeded(this.windowsnButton);
    await this.click(this.windowsnButton);
  }

  async openHelpArticle() {
    const newpage = await this.waitForNewPage(() =>
      this.click(this.helpArticleButton),
    );

    const head = newpage.getByRole("heading", { name: "Help article" });
    await this.asserttoBeVisible(head);
  }

  async preview() {
    const newpage = await this.waitForNewPage(() =>
      this.click(this.priviewButton),
    );
    const head = newpage.getByRole("heading", { name: "Popup window" });
    await this.asserttoBeVisible(head);
  }

  async signIn() {
    const newpage = await this.waitForNewPage(() =>
      this.click(this.signInButton),
    );
    const AcTitle = newpage.getByRole("heading", {
      name: "Sign in to continue to QA Playground",
    });
    await this.asserttoBeVisible(AcTitle);
    await newpage.getByLabel("Email").fill("abc@gmail.com");
    await newpage.getByLabel("Password").fill("123456");
    await newpage.getByRole("button", { name: "Allow" }).click();
    const actualStatus = await this.getInnerText(this.status);
    const expected = "Signed in as abc@gmail.com";
    await this.assertEqual(actualStatus, expected);
  }
}
