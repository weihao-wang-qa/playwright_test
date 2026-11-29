# Playwright TypeScript Demo

一个基于 Playwright + TypeScript 的 UI 与 API 自动化测试示例项目。项目使用 Page Object Model（POM）组织页面操作，通过 fixture 管理 API 登录，并复用 `storageState` 避免每条 UI 用例重复登录。

## 核心能力

- UI 自动化：使用 Playwright `page`、Page Object 与 `PageManager`。
- API 自动化：使用 `APIRequestContext` 与封装后的 `ApiManager`。
- UI 登录态复用：`globalSetup` 登录一次，保存到 `.auth/user.json`。
- 多 API 账号：测试可用 `test.use({ apiUserName: "user2" })` 选择 `.auth/apiUser.json` 中的账号。
- 报告与诊断：Playwright trace、截图、视频，以及 Allure 结果。

## 目录说明

| 路径 | 用途 |
| --- | --- |
| `tests/` | 测试用例（`*.spec.ts`）。 |
| `pages/` | UI Page Object；页面元素和操作集中在这里。 |
| `pages/pageManager.ts` | 按需创建并管理各个 Page Object。 |
| `apis/` | API 业务封装，例如文章创建、删除。 |
| `base/` | `BasePage`、`BaseApi` 等通用操作封装。 |
| `fixtures/fixtures.ts` | 自定义 `test`、API 登录 fixture、账号选择与自定义测试配置。 |
| `fixtures/uiGlobalSetUp.ts` | UI 测试开始前登录并导出浏览器认证状态。 |
| `data/` | 数据驱动测试使用的 JSON 数据。 |
| `.auth/` | 本地认证状态与测试账号文件；已忽略，不能提交。 |
| `utils/` | 日志等通用工具。 |
| `test-file/` | 上传、下载等测试使用的静态文件。 |
| `playwright.config.ts` | Playwright 项目、浏览器、报告、认证状态和自定义 option 配置。 |
| `Dockerfile` | 在包含 Playwright 浏览器的容器中运行测试。 |
| `Jenkinsfile` | Jenkins CI Pipeline 模板。 |

## 本地准备

```bash
npm ci
npx playwright install
```

创建本地 `.env`（不要提交）：

```env
TEST_EMAIL=ui-test@example.com
TEST_PASSWORD=your-password
```

创建 `.auth/apiUser.json`（不要提交）：

```json
{
  "admin": {
    "email": "admin@example.com",
    "password": "your-password"
  },
  "user2": {
    "email": "user2@example.com",
    "password": "your-password"
  }
}
```

## 运行测试

```bash
npm test
npm run test:ui
```

首次运行时，`globalSetup` 会生成 `.auth/user.json`。该文件保存 cookie/localStorage，只可在本地或 CI 的临时环境中使用。

## API 账号选择

未设置时，`fixtures/fixtures.ts` 中的默认账号会生效。针对不同权限的场景，按账号分组：

```ts
import { test } from "../fixtures/fixtures";

test.describe("user2 scenarios", () => {
  test.use({ apiUserName: "user2" });

  test("creates an article", async ({ loggedInConduit, ApiUrl }) => {
    // loggedInConduit 使用 user2 自动登录
  });
});
```

## Docker

构建镜像：

```bash
docker build -t playwright-ts-demo .
```

运行时需通过环境变量提供 UI 凭据，并将本地 `.auth` 目录只读挂载进容器：

```bash
docker run --rm --ipc=host \
  -e TEST_EMAIL \
  -e TEST_PASSWORD \
  -v "$(pwd)/.auth:/app/.auth:ro" \
  playwright-ts-demo
```

Windows PowerShell 可使用 `${PWD}` 替代 `$(pwd)`。

## CI/CD

The pipeline runs on the Jenkins agent labelled `qa-agent`. `TEST_EMAIL` is a
build parameter (default: `testuser@upex.dev`), while `TEST_PASSWORD` must be
a Jenkins **Secret text** credential with ID `TEST_PASSWORD`.

API 用例的 `ADMIN_EMAIL`、`USER2_EMAIL` 是 Jenkins 构建参数；对应密码必须创建为 Jenkins Secret text 凭据：

- `ADMIN_PASSWORD`
- `USER2_PASSWORD`

Pipeline 会在工作区临时创建 API 账号 JSON、运行 Docker 测试并归档 `playwright-report`、`test-results` 与 `allure-results`。请按实际 Jenkins Credential ID 和账号需求调整。

## 安全规则

- 永远不要提交 `.env`、`.auth/`、token、cookie 或真实密码。
- 不要在日志中输出密码、完整 Token 或 `.auth/user.json` 内容。
- CI 中使用 Jenkins Credentials，而不是把凭据写进 Jenkinsfile。
