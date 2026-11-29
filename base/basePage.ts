import {
  expect,
  type Dialog,
  type Download,
  type FileChooser,
  type Page,
  type Locator,
} from "@playwright/test";
import logger from "../utils/logger";

type AriaRole = Parameters<Page["getByRole"]>[0];

export class BasePage {
  constructor(protected readonly page: Page) {}

  private async executeAction<T>(
    actionName: string,
    locator: Locator,
    action: () => Promise<T>,
  ): Promise<T> {
    try {
      return await action();
    } catch (error) {
      logger.error(
        `${actionName} failed -> ${locator.toString()}. Error: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );

      throw error;
    }
  }

  private async executeAssertion(
    assertionName: string,
    assertion: () => void | Promise<void>,
    target: string,
  ): Promise<void> {
    try {
      await assertion();
    } catch (error) {
      logger.error(
        `${assertionName} failed -> ${target}. Error: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );

      throw error;
    }
  }

  private formatAssertionValue(value: unknown): string {
    try {
      return JSON.stringify(value) ?? String(value);
    } catch {
      return String(value);
    }
  }

  getByRole(role: AriaRole, name?: string | RegExp, exact?: boolean): Locator {
    return this.page.getByRole(role, { name, exact });
  }

  getByLabel(
    label: Parameters<Page["getByLabel"]>[0],
    options?: Parameters<Page["getByLabel"]>[1],
  ): Locator {
    return this.page.getByLabel(label, options);
  }

  getByLocator(locator: string): Locator {
    return this.page.locator(locator);
  }

  getByPlaceHolder(
    placeholder: Parameters<Page["getByPlaceholder"]>[0],
    options?: Parameters<Page["getByPlaceholder"]>[1],
  ): Locator {
    return this.page.getByPlaceholder(placeholder, options);
  }

  getByText(
    text: Parameters<Page["getByText"]>[0],
    options?: Parameters<Page["getByText"]>[1],
  ): Locator {
    return this.page.getByText(text, options);
  }

  getByTestId(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  getByCss(cssSelector: string): Locator {
    return this.page.locator(cssSelector);
  }

  filterByText(locator: Locator, text: string | RegExp): Locator {
    return locator.filter({ hasText: text });
  }

  filterByNotText(locator: Locator, text: string): Locator {
    return locator.filter({ hasNotText: text });
  }

  filterByLocator(locator: Locator, innerLocator: Locator): Locator {
    return locator.filter({ has: innerLocator });
  }

  filterByNotLocator(locator: Locator, innerLocator: Locator): Locator {
    return locator.filter({ hasNot: innerLocator });
  }

  // 常用操作

  async click(locator: Locator): Promise<void> {
    return this.executeAction("Click", locator, () => locator.click());
  }

  async fill(locator: Locator, value: string): Promise<void> {
    return this.executeAction("Fill", locator, () => locator.fill(value));
  }

  async check(locator: Locator): Promise<void> {
    return this.executeAction("Check", locator, () => locator.check());
  }

  async uncheck(locator: Locator): Promise<void> {
    return this.executeAction("Uncheck", locator, () => locator.uncheck());
  }

  async press(locator: Locator, key: string): Promise<void> {
    return this.executeAction("Press", locator, () => locator.press(key));
  }

  //选中文本
  async selectText(locator: Locator): Promise<void> {
    return this.executeAction("SelectText", locator, () =>
      locator.selectText(),
    );
  }

  async selectByValue(locator: Locator, value: string): Promise<void> {
    await this.executeAction("SelectByValue", locator, () =>
      locator.selectOption({ value }),
    );
  }

  async selectByText(locator: Locator, label: string): Promise<void> {
    await this.executeAction("SelectByText", locator, () =>
      locator.selectOption({ label }),
    );
  }

  async hover(locator: Locator): Promise<void> {
    return this.executeAction("Hover", locator, () => locator.hover());
  }

  async clear(locator: Locator): Promise<void> {
    return this.executeAction("Clear", locator, () => locator.clear());
  }

  waitForLocator(
    locator: Locator,
    option?: Parameters<Locator["waitFor"]>[0],
  ): ReturnType<Locator["waitFor"]> {
    return locator.waitFor(option);
  }

  // 仅用于调试或明确需要固定延时的场景；业务等待优先使用 locator / URL / response。
  waitForTimeout(timeout: number): Promise<void> {
    return this.page.waitForTimeout(timeout);
  }

  //文案提取
  getTextContent(locator: Locator): Promise<string | null> {
    return this.executeAction("GetTextContent", locator, () =>
      locator.textContent(),
    );
  }

  getInnerText(locator: Locator): Promise<string> {
    return this.executeAction("GetInnerText", locator, () =>
      locator.innerText(),
    );
  }

  getAllTextContents(locator: Locator): ReturnType<Locator["allTextContents"]> {
    return this.executeAction("GetAllTextContents", locator, () =>
      locator.allTextContents(),
    );
  }

  getInputValue(locator: Locator): Promise<string> {
    return this.executeAction("GetInputValue", locator, () =>
      locator.inputValue(),
    );
  }

  getAttribute(locator: Locator, name: string): Promise<string | null> {
    return this.executeAction("GetAttribute", locator, () =>
      locator.getAttribute(name),
    );
  }

  getPageTitle(): ReturnType<Page["title"]> {
    return this.page.title();
  }

  // 上传文件
  async setInputFile(
    locator: Locator,
    files: string | string[],
  ): Promise<void> {
    return this.executeAction("SetInputFiles", locator, () =>
      locator.setInputFiles(files),
    );
  }

  async chooseFiles(
    trigger: () => Promise<void>,
    files: Parameters<FileChooser["setFiles"]>[0],
  ): Promise<void> {
    try {
      const [fileChooser] = await Promise.all([
        this.page.waitForEvent("filechooser"),
        trigger(),
      ]);

      await fileChooser.setFiles(files);
    } catch (error) {
      logger.error(
        `ChooseFiles failed. Error: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );

      throw error;
    }
  }

  async waitForDownload(trigger: () => Promise<void>): Promise<Download> {
    try {
      const [download] = await Promise.all([
        this.page.waitForEvent("download"),
        trigger(),
      ]);

      return download;
    } catch (error) {
      logger.error(
        `WaitForDownload failed. Error: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );

      throw error;
    }
  }

  async downloadFiles(trigger: () => Promise<void>, savePath: string) {
    const download = await this.waitForDownload(trigger);
    await download.saveAs(savePath);
    return download.suggestedFilename();
  }

  async scrollIntoViewIfNeeded(locator: Locator): Promise<void> {
    return this.executeAction("ScrollIntoView", locator, () =>
      locator.scrollIntoViewIfNeeded(),
    );
  }

  async dblclick(locator: Locator): Promise<void> {
    return this.executeAction("DoubleClick", locator, () => locator.dblclick());
  }

  async focus(locator: Locator): Promise<void> {
    return this.executeAction("Focus", locator, () => locator.focus());
  }

  async dragTo(fromLocator: Locator, toLocator: Locator): Promise<void> {
    try {
      await fromLocator.dragTo(toLocator);
    } catch (error) {
      logger.error(
        `DragTo failed: ${fromLocator.toString()} -> ${toLocator.toString()}. Error: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );

      throw error;
    }
  }

  boundingBox(locator: Locator): ReturnType<Locator["boundingBox"]> {
    return this.executeAction("BoundingBox", locator, () =>
      locator.boundingBox(),
    );
  }

  // 常用断言
  async assertEqual<T>(
    actual: T,
    expected: T,
    option: boolean = false,
  ): Promise<void> {
    if (option) {
      expect.soft(actual as any).toEqual(expected);
      return;
    }

    await this.executeAssertion(
      "AssertEqual",
      () => expect(actual as any).toEqual(expected),
      `actual: ${this.formatAssertionValue(actual)}, expected: ${this.formatAssertionValue(expected)}`,
    );
  }

  async assertChecked(
    locator: Locator,
    checked = true,
    option: boolean = false,
  ): Promise<void> {
    if (option) {
      await expect.soft(locator).toBeChecked({ checked });
      return;
    }

    await this.executeAssertion(
      "AssertChecked",
      () => expect(locator).toBeChecked({ checked }),
      locator.toString(),
    );
  }

  async asserttoBeVisible(
    locator: Locator,
    option: boolean = false,
  ): Promise<void> {
    if (option) {
      await expect.soft(locator).toBeVisible();
      return;
    }
    await this.executeAssertion(
      "AssertVisible",
      () => expect(locator).toBeVisible(),
      locator.toString(),
    );
  }

  async asserttoBeHidden(
    locator: Locator,
    option: boolean = false,
  ): Promise<void> {
    if (option) {
      await expect.soft(locator).toBeHidden();
      return;
    }
    await this.executeAssertion(
      "AssertHidden",
      () => expect(locator).toBeHidden(),
      locator.toString(),
    );
  }

  async assertHaveText(
    locator: Locator,
    text: string | RegExp | Array<string | RegExp>,
    option: boolean = false,
  ): Promise<void> {
    if (option) {
      await expect.soft(locator).toHaveText(text);
      return;
    }

    await this.executeAssertion(
      "AssertHaveText",
      () => expect(locator).toHaveText(text),
      locator.toString(),
    );
  }

  // 鼠标操作
  async mouseMove(x: number, y: number): Promise<void> {
    await this.page.mouse.move(x, y);
  }

  async mouseDown(): Promise<void> {
    await this.page.mouse.down();
  }

  async mouseUp(): Promise<void> {
    await this.page.mouse.up();
  }

  async mouseClick(x: number, y: number): Promise<void> {
    await this.page.mouse.click(x, y);
  }

  async mouseDbClick(x: number, y: number): Promise<void> {
    await this.page.mouse.dblclick(x, y);
  }

  async mouseWheel(x: number, y: number): Promise<void> {
    await this.page.mouse.wheel(x, y);
  }

  frameLocator(selector: string): ReturnType<Page["frameLocator"]> {
    return this.page.frameLocator(selector);
  }

  async waitForNewPage(action: () => Promise<void>): Promise<Page> {
    //浏览器新窗口
    const [newPage] = await Promise.all([
      this.page.waitForEvent("popup", {
        timeout: 15000,
      }),
      action(),
    ]);
    await newPage.waitForLoadState("domcontentloaded", {
      timeout: 15000,
    });
    return newPage;
  }

  //弹窗操作
  async withDialog<T>(
    trigger: () => Promise<void>,
    handle: (dialog: Dialog) => Promise<T>,
  ): Promise<T> {
    const [result] = await Promise.all([
      this.page.waitForEvent("dialog").then(handle),
      trigger(),
    ]);
    return result;
  }

  acceptDialog(trigger: () => Promise<void>): Promise<void> {
    return this.withDialog(trigger, (dialog) => dialog.accept());
  }

  dismissDialog(trigger: () => Promise<void>): Promise<void> {
    return this.withDialog(trigger, (dialog) => dialog.dismiss());
  }

  sendDialogTextAndGetMessage(
    trigger: () => Promise<void>,
    text: string,
  ): Promise<string> {
    return this.withDialog(trigger, async (dialog) => {
      const message = dialog.message();
      await dialog.accept(text);
      return message;
    });
  }

  dismissDialogAndGetMessage(trigger: () => Promise<void>): Promise<string> {
    return this.withDialog(trigger, async (dialog) => {
      const message = dialog.message();
      await dialog.dismiss();
      return message;
    });
  }

  acceptDialogAndGetMessage(trigger: () => Promise<void>): Promise<string> {
    return this.withDialog(trigger, async (dialog) => {
      const message = dialog.message();
      await dialog.accept();
      return message;
    });
  }

  navigateTo(
    url: Parameters<Page["goto"]>[0],
    options?: Parameters<Page["goto"]>[1],
  ): ReturnType<Page["goto"]> {
    return this.page.goto(url, {
      ...options,
      waitUntil: "domcontentloaded",
    });
  }

  // 页面刷新
  reload(options?: Parameters<Page["reload"]>[0]): ReturnType<Page["reload"]> {
    return this.page.reload(options);
  }

  //返回上一页
  goBack(options?: Parameters<Page["goBack"]>[0]): ReturnType<Page["goBack"]> {
    return this.page.goBack(options);
  }

  // 等待URL匹配
  waitForURL(
    url: Parameters<Page["waitForURL"]>[0],
    options?: Parameters<Page["waitForURL"]>[1],
  ): ReturnType<Page["waitForURL"]> {
    return this.page.waitForURL(url, {
      waitUntil: "domcontentloaded",
      ...options,
    });
  }

  // 等待接口响应
  waitForResponse(
    urlOrPredicate: Parameters<Page["waitForResponse"]>[0],
    options?: Parameters<Page["waitForResponse"]>[1],
  ): ReturnType<Page["waitForResponse"]> {
    return this.page.waitForResponse(urlOrPredicate, options);
  }

  //截图：
  screenshotPage(
    path?: string,
    fullPage = false,
  ): ReturnType<Page["screenshot"]> {
    return this.page.screenshot({ path, fullPage });
  }

  screenshotLocator(
    locator: Locator,
    path?: string,
  ): ReturnType<Locator["screenshot"]> {
    return locator.screenshot({ path });
  }

  pressKey(key: Parameters<Page["keyboard"]["press"]>[0]): Promise<void> {
    return this.page.keyboard.press(key);
  }

  //键盘输入
  typeKeyboardText(
    text: string,
    options?: Parameters<Page["keyboard"]["type"]>[1],
  ): Promise<void> {
    return this.page.keyboard.type(text, options);
  }

  //键盘插入文本
  insertKeyboardText(text: string): Promise<void> {
    return this.page.keyboard.insertText(text);
  }

  async mockResponse(
    url: string | RegExp,
    mockResponse: unknown,
    status = 200,
  ): Promise<void> {
    await this.page.route(url, async (route) => {
      await route.fulfill({
        status,
        contentType: "application/json",
        body: JSON.stringify(mockResponse),
      });
    });
  }
}
