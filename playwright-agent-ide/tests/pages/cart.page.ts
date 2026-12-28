import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly emptyCartMessage: Locator;
  readonly blueTopRow: Locator;
  readonly blueTopQuantity: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emptyCartMessage = page.getByText('Cart is empty! Click here to buy products.');
    this.blueTopRow = page
      .getByRole('row')
      .filter({ has: page.getByRole('link', { name: 'Blue Top', exact: true }) });
    this.blueTopQuantity = this.blueTopRow.getByRole('button', { name: '1', exact: true });
  }
}
