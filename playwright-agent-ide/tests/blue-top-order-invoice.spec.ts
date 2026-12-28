// spec: specs/blue-top-order-invoice.plan.md
// seed: None (the page object navigates directly to the confirmation URL)
import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { OrderConfirmationPage } from './pages/order-confirmation.page';

test.describe('Blue Top order confirmation', () => {
  test('download-invoice-for-confirmed-order', async ({ page }, testInfo) => {
    const confirmationPage = new OrderConfirmationPage(page);

    // 1. Open the order confirmation page for order 500.
    await confirmationPage.goto('500');
    await expect(page).toHaveURL('https://automationexercise.com/payment_done/500');
    await expect(confirmationPage.orderPlacedHeading).toBeVisible();
    await expect(confirmationPage.confirmationMessage).toBeVisible();

    // 2. Download the invoice.
    const invoicePath = testInfo.outputPath('invoice.txt');
    const download = await confirmationPage.downloadInvoice(invoicePath);
    expect(download.suggestedFilename()).toBe('invoice.txt');
    const invoice = await readFile(invoicePath, 'utf8');
    expect(invoice).toContain('Your total purchase amount is 500');
  });
});
