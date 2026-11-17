import { type Page } from "@playwright/test";
import { BasePage } from "../base/basePage";
import logger from "../utils/logger";
// email： "testuser@upex.dev" ， password： "Test123!"

export class TablePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async tableSearch(invoice: string, expectedCount: number) {
    const searchButton = this.page.getByPlaceholder("Search invoices...");
    await this.fill(searchButton, invoice);
    await this.waitForTimeout(200);
    const tableBody = this.page.locator("table tbody");
    const rows = tableBody.locator("tr");
    const count = await rows.count();
    this.assertEqual(count, expectedCount);
    for (let i = 0; i < count; i++) {
      const row = rows.nth(i);
      const column = row.locator("td").nth(1);
      const invoiceValue = await this.getInnerText(column);
      this.assertEqual(invoiceValue, invoice);
    }
  }

  async tableSelect(invoiceList: string[]) {
    let expectedValue = `Selected Rows:`;
    for (const invoice of invoiceList) {
      const tableBody = this.page.locator("table tbody");
      const rows = tableBody.locator("tr");
      const targetRow = this.filterByText(rows, invoice);
      await this.scrollIntoViewIfNeeded(targetRow);
      const checkbox = targetRow.getByRole("checkbox");
      this.click(checkbox);
      await this.waitForTimeout(300);
      const selectRows = this.page.getByTestId("selected-rows");
      const selectRowsValue = await this.getInnerText(selectRows);
      console.log(selectRowsValue);
      const index = invoiceList.indexOf(invoice);
      if (index === 0) {
        expectedValue = expectedValue + ` ${invoice}`;
      } else {
        expectedValue = expectedValue + `, ${invoice}`;
      }
      this.assertEqual(selectRowsValue, expectedValue);
    }
  }
}
