import { test } from "../fixtures/uiFixtures";
import { PageManager } from "../pages/pageManager";
import type { DropdownMenuData } from "../data/dataType";
import dropdownData from "../data/dropDownMenu.json";

test(`date picker`, async ({ loggedInPage }) => {
  const pm = new PageManager(loggedInPage);
  await test.step("Navigate to Dropdown Menus", async () => {
    await pm.navigatePage.gotoDatePicker();
  });

  await test.step(`date picker`, async () => {
    const targetDate = new Date("2026-12-18");
    await pm.datePickers.datePick(targetDate);
  });
});
