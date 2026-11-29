import { chromium, type FullConfig } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { LoginPage } from "../pages/loginPage";
import logger from "../utils/logger";

const authFile = ".auth/user.json";

async function globalSetup(_config: FullConfig) {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    baseURL: "https://dojo.upexgalaxy.com",
  });
  const page = await context.newPage();

  try {
    const loginPage = new LoginPage(page);
    const email = process.env.TEST_EMAIL;
    const password = process.env.TEST_PASSWORD;

    if (!email || !password) {
      throw new Error("缺少 TEST_EMAIL 或 TEST_PASSWORD，请检查 .env 文件。");
    }

    try {
      await loginPage.login(email, password);
    } catch (error) {
      console.log("========== Jenkins Page Diagnostics ==========");

      console.log("Current URL:", page.url());
      console.log("Page Title:", await page.title());

      const inputs = await page.locator("input").evaluateAll((elements) =>
        elements.map((element) => ({
          type: element.getAttribute("type"),
          placeholder: element.getAttribute("placeholder"),
          name: element.getAttribute("name"),
        })),
      );

      console.log("Input Elements:", JSON.stringify(inputs, null, 2));

      console.log(
        "Body Content:",
        (await page.locator("body").innerText()).slice(0, 2000),
      );

      await mkdir("test-results", { recursive: true });

      await page.screenshot({
        path: "test-results/jenkins-login-debug.png",
        fullPage: true,
      });

      console.log("========== Diagnostics Completed ==========");

      throw error;
    }

    logger.info("========== Login Fixture Completed ==========");
    await mkdir(dirname(authFile), { recursive: true });
    await context.storageState({ path: authFile });
  } finally {
    await browser.close();
  }
}

export default globalSetup;
