import { APIRequestContext } from "@playwright/test";
import { BaseApi } from "../base/baseApi";
import logger from "../utils/logger";

type createArticleResponse = {
  article: {
    slug: string;
    title: string;
    description: string;
    body: string;
  };
};

export class ArticleApi extends BaseApi {
  constructor(protected readonly request: APIRequestContext) {
    super(request);
  }

  async createArticle(
    url: string,
    title: string,
    description: string,
    bodyuse: string,
    tagList: string[] = [],
  ): Promise<createArticleResponse> {
    const header = { "content-type": "application/json; charset=utf-8" };
    const body = {
      article: {
        title: title,
        description: description,
        body: bodyuse,
        tagList: tagList,
      },
    };
    const stringBody = JSON.stringify(body);
    const response = await this.post<createArticleResponse>(url, {
      headers: header,
      data: stringBody,
    });
    const status = response.status();
    if (status !== 201) {
      throw new Error("login Failed");
    }

    const createArticleBody = (await response.json()) as createArticleResponse;
    logger.info(createArticleBody);
    return createArticleBody;
  }

  async deleteArticle(url: string, slugid: string) {
    const urlUse = url + "/api/articles/" + slugid;
    const response2 = await this.delete(urlUse);
    const status = response2.status();
    if (status !== 204) {
      throw new Error("Delete Failed");
    }
    return response2;
  }
}
