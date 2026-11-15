import { test as base, Page } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import logger from "../utils/logger";

type UiFixtures = {
  loggedInPage: Page;
};
// 扩展 Playwright 原生 Fixture
export const test = base.extend<UiFixtures>({
  loggedInPage: async ({ page }, use) => {
    // 1. 实例化登录页面
    const loginPage = new LoginPage(page);
    const email = process.env.TEST_EMAIL;
    const password = process.env.TEST_PASSWORD;

    if (!email || !password) {
      throw new Error("缺少 TEST_EMAIL 或 TEST_PASSWORD，请检查 .env 文件。");
    }

    // 2. 执行登录
    await loginPage.login(email, password);

    logger.info("========== Login Fixture Completed ==========");
    // 3. 将登录后的 Page 提供给测试用例
    await use(page);
  },
});

export { expect } from "@playwright/test";
