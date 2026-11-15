import winston from "winston";
import fs from "fs";
import path from "path";

// 日志目录
const logDir = path.resolve("logs");

// 日志文件
const logFile = path.join(logDir, "test.log");

// 确保日志目录存在
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

// 判断日志文件是否存在
if (fs.existsSync(logFile)) {
  const stats = fs.statSync(logFile);

  const lastModified = new Date(stats.mtime).toDateString();
  const today = new Date().toDateString();

  // 如果不是今天的日志，则清空
  if (lastModified !== today) {
    fs.writeFileSync(logFile, "");
  }
}

const logger = winston.createLogger({
  level: "info",

  format: winston.format.combine(
    winston.format.timestamp({
      format: "YYYY-MM-DD HH:mm:ss",
    }),
    winston.format.printf(({ timestamp, level, message }) => {
      return `${timestamp} ${level.toUpperCase()} ${message}`;
    }),
  ),

  transports: [
    new winston.transports.Console(),

    new winston.transports.File({
      filename: logFile,
    }),
  ],
});

export default logger;
