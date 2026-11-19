import { test } from "../fixtures/fixtures";
import { PageManager } from "../pages/pageManager";
import type { SingleValueSliders } from "../data/dataType";
import singleSliders from "../data/singleValueSliders.json";

const singleSlidersData = singleSliders satisfies SingleValueSliders[];

test.describe("DropDown Menu Tests", () => {
  singleSlidersData.forEach(({ offectX, value }) => {
    test(`should validate single sliders: ${offectX}`, async ({
      page,
    }) => {
      const pm = new PageManager(page);
      await test.step("Navigate to Sliders", async () => {
        await pm.navigatePage.gotoSliders();
      });

      await test.step(`Verify single sliders: ${offectX}`, async () => {
        await pm.sliders.testSingleValueSliders(offectX, value);
      });
    });
  });
});
