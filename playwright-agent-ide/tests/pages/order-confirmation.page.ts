import type { Download, Locator, Page } from '@playwright/test';

export class OrderConfirmationPage {
  readonly page: Page;
  readonly orderPlacedHeading: Locator;
  readonly confirmationMessage: Locator;
  readonly downloadInvoiceLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.orderPlacedHeading = page.getByRole('heading', { name: 'Order Placed!', exact: true });
    this.confirmationMessage = page.getByText(
      'Congratulations! Your order has been confirmed!',
      { exact: true },
    );
    this.downloadInvoiceLink = page.getByRole('link', { name: 'Download Invoice', exact: true });
  }

  async goto(orderId: string) {
    await this.page.goto(`https://automationexercise.com/payment_done/${orderId}`);
  }

  async downloadInvoice(destination: string): Promise<Download> {
    const downloadPromise = this.page.waitForEvent('download');
    await this.downloadInvoiceLink.click();
    const download = await downloadPromise;
    await download.saveAs(destination);
    return download;
  }
}
