import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";

export class NavigatePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * 每个测试都会获得新的空白页面；globalSetup 只恢复认证状态，不会复用它登录时的页面。
   */
  async gotoNavigationPage(targetPath?: string) {
    await this.navigateTo("/");
    if (!targetPath) {
      await this.asserttoBeVisible(this.getByText("Text Fields"));
      return;
    }

    const card = this.getByCss(`a[href="${targetPath}"]`);
    await this.asserttoBeVisible(card);
    await card.scrollIntoViewIfNeeded();

    const navigation = this.waitForURL(`**${targetPath}`, { timeout: 3_000 });
    await this.click(card);

    try {
      await navigation;
    } catch {
      await this.navigateTo(targetPath);
    }
  }

  async gotoTextFields() {
    await this.gotoNavigationPage("/components/input/text-fields");
  }

  async gotoDropdownMenu() {
    await this.gotoNavigationPage("/components/input/dropdown-menus");
  }

  async gotoSliders() {
    await this.gotoNavigationPage("/components/input/sliders");
  }

  async gotoDatePicker() {
    await this.gotoNavigationPage("/components/input/date-pickers");
  }

  async gotoTables() {
    await this.gotoNavigationPage("/components/data/tables");
  }

  async gotoTooltips() {
    await this.gotoNavigationPage("/components/feedback/tooltips");
  }

  async gotoFileUpload() {
    await this.gotoNavigationPage("/components/input/file-uploads");
  }

  async gotoFileDownload() {
    await this.gotoNavigationPage("/components/interaction/file-downloads");
  }
}
