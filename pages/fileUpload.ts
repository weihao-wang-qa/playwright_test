import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import path from "path";
import logger from "../utils/logger";

export class FIleUpload extends BasePage {
  private filePath = path.resolve("test-file", "abc.txt");
  private fileInputLocator = this.getByLabel("Choose a file");
  private uploadButton = this.getByRole("button", "Upload");
  private uploadSuccess = this.getByTestId("upload-success");
  constructor(page: Page) {
    super(page);
  }

  async uploadFile(msg: string) {
    await this.setInputFile(this.fileInputLocator, this.filePath);
    await this.click(this.uploadButton);
    const successMsg = await this.getInnerText(this.uploadSuccess);
    await this.assertEqual(successMsg, msg);
  }
}
