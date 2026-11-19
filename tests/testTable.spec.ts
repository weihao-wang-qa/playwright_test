import { test } from "../fixtures/fixtures";
import { PageManager } from "../pages/pageManager";
import type { TableSearch } from "../data/dataType";
import tableSearch from "../data/tableSearch.json";

const tableSearchs = tableSearch satisfies TableSearch[];

test.describe("Table Tests", () => {
  tableSearchs.forEach(({ invoice, expectedCount }) => {
    test(`Test Tables Search ${invoice}`, async ({ page }) => {
      const pm = new PageManager(page);
      await test.step("Navigate to TextFields", async () => {
        await pm.navigatePage.gotoTables();
      });

      await test.step(`Verify email fill`, async () => {
        await pm.tablePage.tableSearch(invoice, expectedCount);
      });
    });
  });
});

test(`Test Tables CHeck`, async ({ page }) => {
  const pm = new PageManager(page);
  await test.step("Navigate to TextFields", async () => {
    await pm.navigatePage.gotoTables();
  });

  const checkList = ["INV002", "INV004", "INV006"];
  await test.step(`Verify email fill`, async () => {
    await pm.tablePage.tableSelect(checkList);
  });
});
