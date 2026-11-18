import { APIRequestContext, APIResponse } from "@playwright/test";
import { BaseApi } from "../base/baseApi";
import logger from "../utils/logger";

type loginResponse = {
  user?: {
    token: string;
  };
};

export class LoginConduit extends BaseApi {
  constructor(protected readonly request: APIRequestContext) {
    super(request);
  }

  async loginConduitAndGetToken(url: string, email: string, password: string) {
    const header = { "content-type": "application/json; charset=utf-8" };
    const body = {
      user: { email: email, password: password },
    };
    const stringBody = JSON.stringify(body);
    const response = await this.post<loginResponse>(url, {
      headers: header,
      data: stringBody,
    });
    const status = response.status();
    if (status !== 200) {
      throw new Error("login Failed");
    }

    const bodyUse = await response.json();
    const token = bodyUse.user?.token;
    if (!token) {
      throw new Error("token not exist");
    }

    return token;
  }
}
