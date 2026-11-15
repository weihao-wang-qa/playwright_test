import { type Page } from "@playwright/test";
import { BasePage } from "../base/basePage";
import logger from "../utils/logger";
// email： "testuser@upex.dev" ， password： "Test123!"

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async login(email: string, password: string) {
    await this.page.goto("/login");
    await this.page.getByPlaceholder("you@example.com").fill(email);
    await this.page.getByPlaceholder("Enter your password").fill(password);
    await this.page.getByRole("button", { name: "Sign in" }).click();
    await this.page.getByTestId("app-logo-upex").click();
    await this.asserttoBeVisible(this.page.getByText("Welcome to UPEX DOJO"));
    logger.info("========== Login Success ==========");
  }
}
