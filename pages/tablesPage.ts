import { type Page } from "@playwright/test";
import { BasePage } from "../base/basePage";
import logger from "../utils/logger";
// email： "testuser@upex.dev" ， password： "Test123!"

export class TablePage extends BasePage {
  private searchButton = this.getByPlaceHolder("Search invoices...");
  private tableBody = this.getByLocator("table tbody");
  private selectRows = this.getByTestId("selected-rows");
  constructor(page: Page) {
    super(page);
  }

  async tableSearch(invoice: string, expectedCount: number) {
    await this.fill(this.searchButton, invoice);
    await this.waitForTimeout(200);
    const rows = this.tableBody.locator("tr");
    const count = await rows.count();
    await this.assertEqual(count, expectedCount);
    for (let i = 0; i < count; i++) {
      const row = rows.nth(i);
      const column = row.locator("td").nth(1);
      const invoiceValue = await this.getInnerText(column);
      await this.assertEqual(invoiceValue, invoice);
    }
  }

  async tableSelect(invoiceList: string[]) {
    let expectedValue = `Selected Rows:`;
    for (const invoice of invoiceList) {
      const rows = this.tableBody.locator("tr");
      const targetRow = this.filterByText(rows, invoice);
      await this.scrollIntoViewIfNeeded(targetRow);
      const checkbox = targetRow.getByRole("checkbox");
      await this.click(checkbox);
      await this.waitForTimeout(300);
      const selectRowsValue = await this.getInnerText(this.selectRows);
      console.log(selectRowsValue);
      const index = invoiceList.indexOf(invoice);
      if (index === 0) {
        expectedValue = expectedValue + ` ${invoice}`;
      } else {
        expectedValue = expectedValue + `, ${invoice}`;
      }
      await this.assertEqual(selectRowsValue, expectedValue);
    }
  }
}
