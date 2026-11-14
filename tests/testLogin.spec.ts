import { test, expect } from "@playwright/test";

test("login", async ({ page }) => {
  await page.goto("/login");
  const loginForm = page.locator(".login-form").filter({
    has: page.getByRole("heading", {
      name: "Login to your account",
    }),
  });
  await loginForm.getByPlaceholder("Email Address").fill("testuser@upex.dev");
  await loginForm.getByPlaceholder("Password").fill("Test123!");
  await page.getByRole("button", { name: "Login" }).click();
});
