import type { Locator, Page } from '@playwright/test';

export class ProductDetailsPage {
  readonly page: Page;
  readonly productHeading: Locator;
  readonly reviewerNameInput: Locator;
  readonly reviewerEmailInput: Locator;
  readonly reviewInput: Locator;
  readonly submitReviewButton: Locator;
  readonly reviewSuccessMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productHeading = page.getByRole('heading', { name: 'Blue Top', exact: true });
    this.reviewerNameInput = page.getByRole('textbox', { name: 'Your Name', exact: true });
    this.reviewerEmailInput = page.getByRole('textbox', { name: 'Email Address', exact: true });
    this.reviewInput = page.getByRole('textbox', { name: 'Add Review Here!', exact: true });
    this.submitReviewButton = page.getByRole('button', { name: 'Submit', exact: true });
    this.reviewSuccessMessage = page.getByText('Thank you for your review.', { exact: true });
  }

  async goto() {
    await this.page.goto('https://automationexercise.com/product_details/1');
  }

  async submitReview(name: string, email: string, review: string) {
    await this.reviewerNameInput.fill(name);
    await this.reviewerEmailInput.fill(email);
    await this.reviewInput.fill(review);
    await this.submitReviewButton.click();
  }
}
