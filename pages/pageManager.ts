import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import { TextFields } from "../pages/testFields";
import { NavigatePage } from "../pages/navigatePage";
import { DropdownMenu } from "../pages/dropdownMenuPage";

export class PageManager {
  private _textFields?: TextFields;
  private _navigatePage?: NavigatePage;
  private _dropdownMenu?: DropdownMenu;

  constructor(private page: Page) {}

  get textFields(): TextFields {
    if (!this._textFields) {
      this._textFields = new TextFields(this.page);
    }

    return this._textFields;
  }

  get navigatePage(): NavigatePage {
    if (!this._navigatePage) {
      this._navigatePage = new NavigatePage(this.page);
    }

    return this._navigatePage;
  }

  get dropdownMenu(): DropdownMenu {
    if (!this._dropdownMenu) {
      this._dropdownMenu = new DropdownMenu(this.page);
    }

    return this._dropdownMenu;
  }
}
