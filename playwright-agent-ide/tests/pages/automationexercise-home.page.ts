import type { Locator, Page } from '@playwright/test';

export class AutomationExerciseHomePage {
  readonly page: Page;
  readonly heroHeading: Locator;
  readonly heroDescriptionHeading: Locator;
  readonly categoryHeading: Locator;
  readonly brandsHeading: Locator;
  readonly featuredItemsHeading: Locator;
  readonly recommendedItemsHeading: Locator;
  readonly subscriptionHeading: Locator;
  readonly featuredProductCards: Locator;
  readonly blueTopCard: Locator;
  readonly blueTopViewProductLink: Locator;
  readonly addedToCartHeading: Locator;
  readonly addedToCartMessage: Locator;
  readonly viewCartLink: Locator;
  readonly subscriptionEmail: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heroHeading = page.getByRole('heading', { name: 'AutomationExercise', exact: true });
    this.heroDescriptionHeading = page.getByRole('heading', {
      name: 'Full-Fledged practice website for Automation Engineers',
      exact: true,
    });
    this.categoryHeading = page.getByRole('heading', { name: 'Category', exact: true });
    this.brandsHeading = page.getByRole('heading', { name: 'Brands', exact: true });
    this.featuredItemsHeading = page.getByRole('heading', { name: 'Features Items', exact: true });
    this.recommendedItemsHeading = page.getByRole('heading', { name: 'recommended items', exact: true });
    this.subscriptionHeading = page.getByRole('heading', { name: 'Subscription', exact: true });
    this.featuredProductCards = page.locator('.features_items .product-image-wrapper');
    this.blueTopCard = this.featuredProductCards.filter({
      has: page.getByText('Blue Top', { exact: true }),
    });
    this.blueTopViewProductLink = this.blueTopCard.getByRole('link', { name: 'View Product', exact: true });
    this.addedToCartHeading = page.getByRole('heading', { name: 'Added!', exact: true });
    this.addedToCartMessage = page.getByText('Your product has been added to cart.', { exact: true });
    this.viewCartLink = page.getByRole('link', { name: 'View Cart', exact: true });
    this.subscriptionEmail = page.getByPlaceholder('Your email address');
  }

  async goto() {
    await this.page.goto('https://automationexercise.com/');
  }

  async openBlueTop() {
    await this.blueTopViewProductLink.click();
  }

  async openProducts() {
    await this.page.getByRole('link', { name: 'Products', exact: true }).click();
  }

  async openCart() {
    await this.page.getByRole('link', { name: 'Cart', exact: true }).click();
  }

  async addBlueTopToCart() {
    await this.blueTopCard.getByRole('link', { name: 'Add to cart', exact: true }).click();
  }

  async submitEmptySubscription() {
    await this.subscriptionEmail.press('Enter');
  }
}
