import { test as base, APIRequestContext } from "@playwright/test";
// import { LoginPage } from "../pages/loginPage";
import { ApiManager } from "../apis/apiManager";
import logger from "../utils/logger";

type UiFixtures = {
  loggedInConduit: APIRequestContext;
};
// 扩展 Playwright 原生 Fixture
export const test = base.extend<UiFixtures>({
  /*
   * 登录状态现在由 globalSetup 写入 .auth/user.json，并由 config.use.storageState
   * 自动恢复。因此 UI 用例直接使用 Playwright 原生的 { page } 即可。
   * 保留以下旧 fixture 作为学习示例；如需恢复“每条用例单独登录”，取消注释即可。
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
  */
  loggedInConduit: async ({ playwright }, use) => {
    const loginApi = await playwright.request.newContext();
    try {
      const apiManager = new ApiManager(loginApi);
      const baseApiUrl = process.env.CONDUIT_API_URL;
      const email = process.env.CONDUIT_EMAIL;
      const password = process.env.CONDUIT_PASSWORD;
      if (!baseApiUrl || !email || !password) {
        throw new Error(
          "缺少CONDUIT_API_URL 或者 缺少CONDUIT_EMAIL 或 CONDUIT_PASSWORD，请检查 .env 文件。",
        );
      }

      const url = process.env.CONDUIT_API_URL + "/api/users/login";
      const token = await apiManager.loginConduit.loginConduitAndGetToken(
        url,
        email,
        password,
      );

      const api = await playwright.request.newContext({
        extraHTTPHeaders: {
          Authorization: `Token ${token}`,
        },
      });

      try {
        await use(api);
      } finally {
        await api.dispose();
      }
    } finally {
      await loginApi.dispose();
    }
  },
});

export { expect } from "@playwright/test";
