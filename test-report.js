const fs = require("node:fs");
const { spawnSync } = require("node:child_process");

// 每次运行前清理旧的测试结果
fs.rmSync("./allure-results", {
  recursive: true,
  force: true,
});

fs.mkdirSync("./allure-results", {
  recursive: true,
});

// 执行命令
function run(command, args) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    shell: process.platform === "win32",
  });

  return result.status ?? 1;
}

// 1. 运行 Playwright 测试
console.log("\n========== 1. Run Playwright Tests ==========\n");
const testExitCode = run("npx", ["playwright", "test"]);

// 2. 生成 Allure 报告，即使测试失败也继续
console.log("\n========== 2. Generate Allure Report ==========\n");
const generateExitCode = run("npx", [
  "allure",
  "generate",
  "./allure-results",
  "--clean",
]);

if (generateExitCode !== 0) {
  console.error("Allure report generation failed.");
  process.exit(generateExitCode);
}

// 3. 打开报告
console.log("\n========== 3. Open Allure Report ==========\n");
run("npx", ["allure", "open", "./allure-report"]);

// 保留 Playwright 的测试退出状态
if (testExitCode !== 0) {
  console.log("\nSome tests failed. Please check the Allure report.");
  process.exitCode = testExitCode;
}
