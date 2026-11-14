import { test, type Page, expect } from "@playwright/test";
// email： "testuser@upex.dev" ， password： "Test123!"

export class LoginPage {
  constructor(readonly page: Page) {}

  async login(email: string, password: string) {
    await this.page.goto("/login");
    await this.page.getByPlaceholder("you@example.com").fill(email);
    await this.page.getByPlaceholder("Enter your password").fill(password);
    await this.page.getByRole("button", { name: "Sign in" }).click();
    await this.page.getByTestId("app-logo-upex").click();
  }
}
