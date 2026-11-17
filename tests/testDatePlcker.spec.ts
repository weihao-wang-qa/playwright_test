import { test } from "../fixtures/uiFixtures";
import { PageManager } from "../pages/pageManager";
import type { SingleDatePicker, RangeDatePicker } from "../data/dataType";
import singleDatePicker from "../data/singleDatePicker.json";

const singleDate = singleDatePicker satisfies SingleDatePicker[];

test.describe("Date Picker Tests", () => {
  singleDate.forEach(({ dateNeedToSelect }) => {
    test(`single date picker ${dateNeedToSelect}`, async ({ loggedInPage }) => {
      const pm = new PageManager(loggedInPage);
      await test.step("Navigate to date picker page", async () => {
        await pm.navigatePage.gotoDatePicker();
      });

      await test.step(`date picker`, async () => {
        console.log(`Retry count: ${dateNeedToSelect}`);
        const targetDate = new Date(dateNeedToSelect);
        await pm.datePickers.datePick(targetDate);
      });
    });
  });
});

test(`range date picker`, async ({ loggedInPage }) => {
  const pm = new PageManager(loggedInPage);
  await test.step("Navigate to Dropdown Menus", async () => {
    await pm.navigatePage.gotoDatePicker();
  });

  await test.step(`date picker`, async () => {
    const startDate = new Date("2027-05-18");
    const endDate = new Date("2027-06-05");
    await pm.datePickers.rangeDatePick(startDate, endDate);
  });
});
