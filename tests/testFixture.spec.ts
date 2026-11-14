import { test, expect } from "../fixtures/uiFixtures";

test("login test", async ({ loggedInPage }) => {
  await expect(loggedInPage.getByText("Welcome to UPEX DOJO")).toBeVisible();
});
