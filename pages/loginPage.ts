import { type Page } from "@playwright/test";
import { BasePage } from "../base/basePage";
import logger from "../utils/logger";
// email： "testuser@upex.dev" ， password： "Test123!"

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async login(email: string, password: string) {
    await this.navigateTo("/login");
    const emailInput = this.getByPlaceHolder("you@example.com");

    console.log("Visible:", await emailInput.isVisible());
    console.log("Enabled:", await emailInput.isEnabled());
    console.log("Editable:", await emailInput.isEditable());

    console.log("Before fill:", await emailInput.inputValue());

    await emailInput.fill(email, {
      timeout: 10000,
    });

    console.log("After fill:", await emailInput.inputValue());
    await this.fill(this.getByPlaceHolder("Enter your password"), password);
    await this.click(this.getByRole("button", "Sign in"));
    await this.click(this.getByTestId("app-logo-upex"));
    await this.asserttoBeVisible(this.getByText("Welcome to UPEX DOJO"));
    logger.info("========== Login Success ==========");
  }
}
