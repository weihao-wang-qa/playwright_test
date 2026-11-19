import { test } from "../fixtures/fixtures";
import { ApiManager } from "../apis/apiManager";
import { PageManager } from "../pages/pageManager";
import logger from "../utils/logger";

test("test create Article", async ({ loggedInConduit, ApiUrl }) => {
  const am = new ApiManager(loggedInConduit);
  const url = ApiUrl + "/api/articles/";
  const response = await am.articleApi.createArticle(
    url,
    "test56314590",
    "test4",
    "test4",
  );

  const slugId = response.article.slug;
  const response2 = await am.articleApi.deleteArticle(ApiUrl, slugId);
  logger.info(response2);

  // page.waitForResponse可以获得响应，然后拿到里面的slugID，就是文章ID，可以用来删除文章
});

test.describe("user2 create acticle and ui test", () => {
  test.use({ apiUserName: "user2" });
  test("test create Article", async ({ loggedInConduit, page, ApiUrl }) => {
    const am = new ApiManager(loggedInConduit);
    const url = ApiUrl + "/api/articles/";
    const response = await am.articleApi.createArticle(
      url,
      "test131313",
      "test1313",
      "test1313",
    );
    const slugId = response.article.slug;
    const response2 = await am.articleApi.deleteArticle(ApiUrl, slugId);
    logger.info(response2);

    const pm = new PageManager(page);
    await test.step("Navigate to Tooltips", async () => {
      await pm.navigatePage.gotoTooltips();
    });

    await test.step(`Verify email fill`, async () => {
      await pm.tooltips.showTooltips(
        "This is a tooltip",
        "This is another tooltip",
      );
    });
    // page.waitForResponse可以获得响应，然后拿到里面的slugID，就是文章ID，可以用来删除文章
  });
});
