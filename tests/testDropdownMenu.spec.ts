import { test } from "../fixtures/fixtures";
import { PageManager } from "../pages/pageManager";
import type { DropdownMenuData } from "../data/dataType";
import dropdownData from "../data/dropDownMenu.json";

const fruitOptions = dropdownData satisfies DropdownMenuData[];

test.describe("DropDown Menu Tests", () => {
  test.describe.configure({ retries: 3 });
  fruitOptions.forEach(({ fruit }) => {
    test(`should validate select fruit: ${fruit}`, async ({ page }) => {
      const pm = new PageManager(page);
      await test.step("Navigate to Dropdown Menus", async () => {
        await pm.navigatePage.gotoDropdownMenu();
      });

      await test.step(`Select and verify fruit: ${fruit}`, async () => {
        await pm.dropdownMenu.dropdownMenu(fruit);
      });
    });
  });
});
