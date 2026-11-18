import { BasePage } from "../base/basePage";
import { type Page } from "@playwright/test";
import { TextFields } from "./testFieldsPage";
import { NavigatePage } from "../pages/navigatePage";
import { DropdownMenu } from "../pages/dropdownMenuPage";
import { Sliders } from "../pages/slidersPage";
import { DatePickers } from "../pages/datePickers";
import { TablePage } from "../pages/tablesPage";
import { Tooltips } from "../pages/tooltipsPage";
import { FIleUpload } from "../pages/fileUpload";
import { FileDownload } from "../pages/downloadFilePage";
import { Dialog } from "../pages/dialogPage";
import { Dropdown } from "../pages/selectedPage";
import { NewPage } from "../pages/newPage";
import { Iframe } from "../pages/iframe";

export class PageManager {
  private _textFields?: TextFields;
  private _navigatePage?: NavigatePage;
  private _dropdownMenu?: DropdownMenu;
  private _sliders?: Sliders;
  private _datePickers?: DatePickers;
  private _tablePage?: TablePage;
  private _tooltips?: Tooltips;
  private _fIleUpload?: FIleUpload;
  private _fileDownload?: FileDownload;
  private _dialog?: Dialog;
  private _dropdown?: Dropdown;
  private _newPage?: NewPage;
  private _iframe?: Iframe;

  constructor(private page: Page) {}

  get iframe(): Iframe {
    if (!this._iframe) {
      this._iframe = new Iframe(this.page);
    }

    return this._iframe;
  }

  get newPage(): NewPage {
    if (!this._newPage) {
      this._newPage = new NewPage(this.page);
    }

    return this._newPage;
  }

  get dropdown(): Dropdown {
    if (!this._dropdown) {
      this._dropdown = new Dropdown(this.page);
    }

    return this._dropdown;
  }

  get dialog(): Dialog {
    if (!this._dialog) {
      this._dialog = new Dialog(this.page);
    }

    return this._dialog;
  }

  get fileDownload(): FileDownload {
    if (!this._fileDownload) {
      this._fileDownload = new FileDownload(this.page);
    }

    return this._fileDownload;
  }

  get fIleUpload(): FIleUpload {
    if (!this._fIleUpload) {
      this._fIleUpload = new FIleUpload(this.page);
    }

    return this._fIleUpload;
  }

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

  get datePickers(): DatePickers {
    if (!this._datePickers) {
      this._datePickers = new DatePickers(this.page);
    }

    return this._datePickers;
  }

  get tablePage(): TablePage {
    if (!this._tablePage) {
      this._tablePage = new TablePage(this.page);
    }

    return this._tablePage;
  }

  get tooltips(): Tooltips {
    if (!this._tooltips) {
      this._tooltips = new Tooltips(this.page);
    }

    return this._tooltips;
  }
}
