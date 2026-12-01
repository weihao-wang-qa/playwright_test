# Playwright TypeScript 自动化测试框架

[English README](README.md)

这是一个基于 Playwright 和 TypeScript 的、可维护的端到端与 API 自动化测试框架。项目展示了偏生产化的测试设计：Page Object Model（POM）、可复用 fixture、数据驱动 UI 测试、已认证的 API 客户端、失败诊断、Allure 报告、Docker 执行和 Jenkins 持续集成。

## 核心能力

- **UI 自动化**：通过 Page Object 和 `PageManager` 将定位器与页面操作从测试用例中抽离。
- **API 自动化**：通过 `ApiManager` 和 API 业务封装类，使用 Playwright 的 `APIRequestContext` 完成登录与文章等接口流程。
- **登录状态复用**：全局 setup 仅登录一次并保存浏览器状态，避免每个 UI 用例重复登录。
- **可复用 fixture**：自定义 fixture 提供已认证的 API 上下文；测试可用 `apiUserName` 选择不同账号。
- **数据驱动**：使用 JSON 数据覆盖日期选择器、下拉菜单、滑块、文本输入与表格等场景。
- **失败诊断**：保留重试 trace、失败截图、视频和结构化日志，便于定位问题。
- **可落地交付**：Docker 隔离测试运行环境，Jenkins 执行、发布报告、归档并保留 CI 产物。

## 技术栈

| 领域 | 技术 |
| --- | --- |
| 语言 | TypeScript |
| 测试运行器 | Playwright Test |
| UI 设计 | Page Object Model 与 `PageManager` |
| API 测试 | Playwright `APIRequestContext` |
| 报告 | Allure 与 JUnit XML |
| 容器运行环境 | Docker / 官方 Playwright 镜像 |
| CI/CD | Jenkins Declarative Pipeline |

## 架构

```mermaid
flowchart TB
    Specs[tests/*.spec.ts] --> Fixtures[fixtures\n自定义 test 与认证]
    Specs --> Data[data/*.json\n数据驱动输入]
    Fixtures --> Pages[pages + PageManager\n页面对象]
    Fixtures --> APIs[apis + ApiManager\n已认证 API 客户端]
    Pages --> Base[base/BasePage\n通用 UI 操作与断言]
    APIs --> BaseAPI[base/BaseApi\n通用 API 工具]
    Specs --> Config[playwright.config.ts]
    Config --> Evidence[JUnit + Allure 结果\ntrace、截图、视频]
    Jenkins[Jenkinsfile] --> Docker[Docker 镜像]
    Docker --> Specs
    Evidence --> Jenkins
```

## 项目结构

```text
.
├── apis/                 # API 业务封装与 ApiManager
├── base/                 # 可复用的 UI/API 操作与断言
├── data/                 # 参数化 UI 测试使用的 JSON 数据
├── fixtures/             # 自定义 fixture 与 UI 全局登录 setup
├── pages/                # Page Object 与 PageManager
├── test-file/            # 上传/下载场景所需的静态文件
├── tests/                # Playwright 测试用例
├── utils/                # 日志及通用工具
├── Dockerfile            # 可复现的 Playwright 运行环境
├── Jenkinsfile           # Jenkins Declarative Pipeline
└── playwright.config.ts  # 项目、报告、重试与诊断配置
```

## 工作机制

### UI 登录状态

`fixtures/uiGlobalSetUp.ts` 会在测试执行前完成 UI 登录，并将认证后的浏览器状态写入 `.auth/user.json`。Playwright 通过 `storageState` 在每个 UI 用例中恢复状态，减少重复登录步骤并提高运行稳定性。

### API 认证与 fixture

`fixtures/fixtures.ts` 中的自定义 `test` 会创建已认证的 `APIRequestContext`。本地 API 凭据保存在 `.auth/apiUser.json`；CI 中则由 Jenkins Credentials 临时生成。需要不同权限时，可为测试套件选择账号：

```ts
import { test } from "../fixtures/fixtures";

test.describe("user2 scenarios", () => {
  test.use({ apiUserName: "user2" });

  test("creates an article", async ({ loggedInConduit, ApiUrl }) => {
    // `loggedInConduit` 已以 user2 身份完成认证。
  });
});
```

### 诊断与报告

Playwright 配置会在第一次重试时收集 trace、在失败时保存截图，并为每个测试录制视频。每次运行还会生成 JUnit XML 与 Allure 结果文件。生成的报告和临时产物均被 Git 忽略；CI 会归档对应构建产生的产物。

## 前置条件

- Node.js 20 或更高版本
- npm
- Playwright 支持的浏览器（通过下方命令安装）
- 已配置演示应用所需的有效 UI 和 API 测试账号

## 安装与配置

```bash
git clone <repository-url>
cd playwright-ts-demo
npm ci
npx playwright install
```

创建本地 `.env` 文件，切勿提交：

```env
TEST_EMAIL=ui-test@example.com
TEST_PASSWORD=your-password
```

为 API fixture 创建 `.auth/apiUser.json`，切勿提交：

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
# 运行完整测试集
npm test

# 打开 Playwright UI 模式
npm run test:ui

# 执行测试、生成 Allure 报告并在本地打开
npm run test:report

# 生成或打开已有 Allure 报告
npm run report:generate
npm run report:open
```

首次运行时，全局 setup 会创建 `.auth/user.json`。该文件包含 cookie 和浏览器存储状态，只应保留在本地或短生命周期的 CI 工作区中。

## Docker

构建镜像：

```bash
docker build -t playwright-ts-demo .
```

运行时提供 UI 凭据，并只读挂载本地 API 账号文件。容器会单独将可复用的 UI 登录状态写到 `/app/.auth/user.json`：

```bash
docker run --rm --ipc=host \
  -e TEST_EMAIL \
  -e TEST_PASSWORD \
  -v "$(pwd)/.auth/apiUser.json:/app/.auth/apiUser.json:ro" \
  playwright-ts-demo
```

在 Windows PowerShell 中，请用 `${PWD}` 替代 `$(pwd)`。

## Jenkins CI/CD

Declarative Pipeline 定义在 [`Jenkinsfile`](Jenkinsfile) 中。它要求 Jenkins agent 的标签为 `qa-agent`，并且该 agent 具备 Git 和 Docker 访问能力。

```mermaid
flowchart LR
    A[定时或手动构建] --> B[清理工作区并检出代码]
    B --> C[校验 Git 与 Docker 环境]
    C --> D[构建 Playwright Docker 镜像]
    D --> E[创建临时 API 凭据文件]
    E --> F[在容器中执行 Playwright 测试]
    F --> G[发布 JUnit 与 Allure 结果]
    G --> H[归档构建产物]
    H --> I[删除临时密钥]
```

### Jenkins 配置

- 创建名为 `TEST_PASSWORD`、`ADMIN_PASSWORD` 和 `USER2_PASSWORD` 的 **Secret text** 凭据。
- 配置构建参数 `TEST_EMAIL`、`ADMIN_EMAIL` 和 `USER2_EMAIL`，填写相应账号。
- 安装并配置 Jenkins Allure 插件及 Allure 命令行工具，用于发布 Allure 结果。
- Pipeline 默认每 30 分钟运行一次；如需调整，请修改 Jenkinsfile 中的 `cron('*/30 * * * *')`。

Pipeline 仅为一次性测试容器挂载密钥，归档 `artifacts/**`，并在每次构建后删除临时 `.ci-secrets` 目录。默认保留最近 20 次构建及最近 10 次构建的产物。

## 执行证据与截图

仓库**不应**提交生成的 Allure 完整报告、原始 Jenkins 控制台日志、视频或测试产物。这些文件属于构建输出，可能体积较大、很快过期，或含有敏感的应用数据。

但在作品集或项目主页中，建议在 `docs/images/` 下提交一组小而脱敏的代表性截图：

| 证据 | 建议文件名 | 能说明的能力 |
| --- | --- | --- |
| Allure 套件视图 | `docs/images/allure-suite.png` | 已执行的 UI/API 覆盖、通过状态、耗时与附件 |
| Jenkins 构建趋势 | `docs/images/jenkins-build-history.png` | Pipeline 的持续执行与测试结果趋势 |
| Jenkins 成功日志 | `docs/images/jenkins-success-log.png` | Allure 生成、产物归档与成功完成 |

### Allure 测试执行结果

![Allure 测试执行结果](docs/images/allure-suite.png)

### Jenkins Pipeline 历史

![Jenkins Pipeline 历史](docs/images/jenkins-build-history.png)

### Jenkins 成功构建

![Jenkins 成功构建](docs/images/jenkins-success-log.png)

提交截图前，请模糊或裁掉浏览器地址、内网主机名、用户名、构建路径、token、账号信息及其他环境相关信息。截图用于证明项目能力；完整报告与完整控制台日志应保留在 Jenkins artifact 中。

## 安全说明

- 永远不要提交 `.env`、`.auth/`、`.ci-secrets/`、token、cookie、密码或生成的报告。
- 不要在日志中输出密码、完整 token 或 `storageState` 内容。
- CI 应使用 Jenkins Credentials，不能在 Jenkinsfile 中硬编码密钥。
- 一旦凭据出现在截图、日志、提交记录或共享环境中，应立即轮换。

## 如何扩展框架

1. 为新的 UI 区域在 `pages/` 中新增 Page Object；若会被广泛复用，再通过 `PageManager` 暴露。
2. 在 `tests/` 中新增职责单一的 spec；测试意图保留在 spec 中，页面交互细节放在 Page Object 中。
3. 将可复用数据放到 `data/`，不要在 spec 中重复硬编码。
4. 为可复用的接口流程在 `apis/` 中新增 API 封装类。
5. 始终将新凭据和生成产物排除在版本控制之外。
