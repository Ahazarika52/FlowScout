// spec: specs/product-review.plan.md
// seed: None (the page object navigates directly to the product URL)
import { expect, test } from '@playwright/test';
import { ProductDetailsPage } from './pages/product-details.page';

test.describe('Product review', () => {
  test(
    'submit-review-and-capture-product-page',
    { tag: '@external-write' },
    async ({ page }, testInfo) => {
      const productPage = new ProductDetailsPage(page);

      // 1. Open the Blue Top product details page.
      await productPage.goto();
      await expect(page).toHaveURL('https://automationexercise.com/product_details/1');
      await expect(productPage.productHeading).toBeVisible();
      await expect(productPage.reviewerNameInput).toBeVisible();
      await expect(productPage.reviewerEmailInput).toBeVisible();
      await expect(productPage.reviewInput).toBeVisible();

      // 2. Enter synthetic reviewer details and submit a review.
      await productPage.submitReview(
        'Playwright QA',
        'playwright-qa@example.test',
        'Automated practice review for the Blue Top product page.',
      );
      await expect(productPage.reviewSuccessMessage).toBeVisible();

      // 3. Capture a full-page screenshot.
      await page.screenshot({
        path: testInfo.outputPath('product-review-submitted.png'),
        fullPage: true,
      });
    },
  );
});
