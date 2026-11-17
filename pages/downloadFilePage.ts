import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import path from "path";
import fs from "fs/promises";
import logger from "../utils/logger";

export class FileDownload extends BasePage {
  private fileNameUI = this.getByTestId("file-name");
  private downLoadButton = this.getByRole("button", "Download");
  constructor(page: Page) {
    super(page);
  }

  async downloadFile(saveDir: string, filename: string) {
    //1、创建路径
    const realPath = path.resolve(saveDir);
    await fs.mkdir(realPath, { recursive: true });
    this.waitForTimeout(1000);

    // 2. 确定目标文件路径
    const fileNameUse = path.basename(filename);
    const savePath = path.join(saveDir, fileNameUse);

    // 3. 删除之前存在的同名文件
    await fs.rm(savePath, { force: true });

    const fileExpected = await this.getInnerText(this.fileNameUI);
    const fileName = await this.downloadFiles(
      () => this.click(this.downLoadButton),
      path.resolve(saveDir, filename),
    );

    await this.assertEqual(fileName, fileExpected);

    const stats = await fs.stat(savePath);
    await this.assertEqual(stats.isFile(), true);
  }
}
