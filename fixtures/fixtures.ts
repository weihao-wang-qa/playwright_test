import { test as base, APIRequestContext } from "@playwright/test";
// import { LoginPage } from "../pages/loginPage";
import { ApiManager } from "../apis/apiManager";
import apiUsersData from "../.auth/apiUser.json";
import logger from "../utils/logger";

type ApiUser = {
  email: string;
  password: string;
};

type ApiUsers = Record<string, ApiUser>;
type ApiOptions = {
  apiUserName: string;
};
const apiUsers = apiUsersData as ApiUsers;

export type Fixtures = {
  loggedInConduit: APIRequestContext;
};

export type TestOptions = {
  ApiBaseUrl: string;
  ApiUrl: string;
};
// 扩展 Playwright 原生 Fixture
export const test = base.extend<Fixtures & ApiOptions & TestOptions>({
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
  ApiBaseUrl: ["", { option: true }],
  ApiUrl: ["", { option: true }],
  apiUserName: ["admin", { option: true }],
  loggedInConduit: async ({ playwright, apiUserName, ApiUrl }, use) => {
    const loginApi = await playwright.request.newContext();
    try {
      const user = apiUsers[apiUserName];
      if (!user) {
        throw new Error(
          `apiUser.json 中不存在账号别名 "${apiUserName}"。可用账号：${Object.keys(apiUsers).join(", ")}`,
        );
      }
      const apiManager = new ApiManager(loginApi);
      if (!ApiUrl) {
        throw new Error("缺少ApiUrl");
      }

      const url = `${ApiUrl}/api/users/login`;
      const token = await apiManager.loginConduit.loginConduitAndGetToken(
        url,
        user.email,
        user.password,
      );

      logger.info("token 获取成功");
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
