import { test } from "../fixtures/uiFixtures";
import { PageManager } from "../pages/pageManager";
import type { DropdownMenuData } from "../data/dataType";
import dropdownData from "../data/dropDownMenu.json";
import logger from "../utils/logger";

const fruitOptions = dropdownData satisfies DropdownMenuData[];

test.describe("DropDown Menu Tests", () => {
  fruitOptions.forEach(({ fruit }) => {
    test(`should validate select fruit: ${fruit}`, async ({ loggedInPage }) => {
      const pm = new PageManager(loggedInPage);
      await test.step("Navigate to Dropdown Menus", async () => {
        await pm.navigatePage.gotoDropdownMenu();
      });

      await test.step(`Select and verify fruit: ${fruit}`, async () => {
        await pm.dropdownMenu.dropdownMenu(fruit);
      });
    });
  });
});
