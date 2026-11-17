import { test } from "../fixtures/uiFixtures";
import { PageManager } from "../pages/pageManager";
import type { DropdownMenuData } from "../data/dataType";
import dropdownData from "../data/dropDownMenu.json";

test(`Test Tables Search`, async ({ loggedInPage }) => {
  const pm = new PageManager(loggedInPage);
  await test.step("Navigate to TextFields", async () => {
    await pm.navigatePage.gotoTables();
  });

  await test.step(`Verify email fill`, async () => {
    await pm.tablePage.tableSearch("INV002", 1);
  });
});

test(`Test Tables CHeck`, async ({ loggedInPage }) => {
  const pm = new PageManager(loggedInPage);
  await test.step("Navigate to TextFields", async () => {
    await pm.navigatePage.gotoTables();
  });

  const checkList = ["INV002", "INV004", "INV006"];
  await test.step(`Verify email fill`, async () => {
    await pm.tablePage.tableSelect(checkList);
  });
});
