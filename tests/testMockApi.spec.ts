import { test } from "@playwright/test";

test("mock api", async ({ page }) => {
  const tagUrl = "https://conduit-api.bondaracademy.com/api/tags";
  const tags = {
    tags: ["hello", "hi"],
  };

  const tagsString = JSON.stringify(tags);
  await page.route(tagUrl, async (route) => {
    await route.fulfill({ body: tagsString });
  });

  await page.goto("https://conduit.bondaracademy.com/");
  await page.waitForTimeout(3000);
});

test("mock api responst", async ({ page }) => {
  const tagUrl =
    "https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0";

  await page.route(tagUrl, async (route) => {
    const response = await route.fetch();
    const responseBody = await response.json();
    responseBody.articles[0].title = "title test";
    responseBody.articles[0].description = "desc test";

    await route.fulfill({ body: JSON.stringify(responseBody) });
  });

  await page.goto("https://conduit.bondaracademy.com/");
  await page.waitForTimeout(3000);
});
