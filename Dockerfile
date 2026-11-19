# Playwright 官方镜像已包含 Chromium、Firefox、WebKit 及其系统依赖。
FROM mcr.microsoft.com/playwright:v1.64.1-noble

WORKDIR /app

# 先安装依赖，充分利用 Docker layer cache。
COPY package.json package-lock.json ./
RUN npm ci

# 显式复制测试源码；不会将 .env、.auth、node_modules 或历史报告复制进镜像。
COPY apis ./apis
COPY base ./base
COPY data ./data
COPY fixtures ./fixtures
COPY pages ./pages
COPY test-file ./test-file
COPY tests ./tests
COPY utils ./utils
COPY playwright.config.ts tsconfig.json ./

ENV CI=true

# 运行时通过环境变量提供 TEST_EMAIL / TEST_PASSWORD，
# 并将 .auth/apiUser.json 挂载到 /app/.auth/apiUser.json。
CMD ["npx", "playwright", "test"]
