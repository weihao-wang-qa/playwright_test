import { APIRequestContext } from "@playwright/test";
import { LoginConduit } from "./loginConduit";

export class ApiManager {
  private _loginConduit?: LoginConduit;

  constructor(protected readonly request: APIRequestContext) {}

  get loginConduit(): LoginConduit {
    if (!this._loginConduit) {
      this._loginConduit = new LoginConduit(this.request);
    }

    return this._loginConduit;
  }
}
