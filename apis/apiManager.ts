import { APIRequestContext } from "@playwright/test";
import { LoginConduit } from "./loginConduit";
import { ArticleApi } from "./articleApi";

export class ApiManager {
  private _loginConduit?: LoginConduit;
  private _articleApi?: ArticleApi;

  constructor(protected readonly request: APIRequestContext) {}

  get articleApi(): ArticleApi {
    if (!this._articleApi) {
      this._articleApi = new ArticleApi(this.request);
    }

    return this._articleApi;
  }

  get loginConduit(): LoginConduit {
    if (!this._loginConduit) {
      this._loginConduit = new LoginConduit(this.request);
    }

    return this._loginConduit;
  }
}
