import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import { TextFields } from "./testFieldsPage";
import { NavigatePage } from "../pages/navigatePage";
import { DropdownMenu } from "../pages/dropdownMenuPage";
import { Sliders } from "../pages/slidersPage";

export class PageManager {
  private _textFields?: TextFields;
  private _navigatePage?: NavigatePage;
  private _dropdownMenu?: DropdownMenu;
  private _sliders?: Sliders;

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

  get sliders(): Sliders {
    if (!this._sliders) {
      this._sliders = new Sliders(this.page);
    }

    return this._sliders;
  }
}
