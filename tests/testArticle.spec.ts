import { test } from "../fixtures/uiFixtures";
import { ApiManager } from "../apis/apiManager";

test("test create Article", async ({ loggedInConduit }) => {
  const am = new ApiManager(loggedInConduit);
  const base_url = process.env.CONDUIT_API_URL;
  if (!base_url) {
    throw new Error("缺少CONDUIT_API_URL");
  }
  const url = base_url + "/api/articles/";
  await am.articleApi.createArticle(url, "test3", "test3", "test4");
});
