import { Locator, Page } from '@playwright/test';

export class CartPage {
  page: Page;
  heading: Locator;
  emptyCartMessage: Locator;
  checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'My Cart', exact: true });
    this.emptyCartMessage = page.getByRole('heading', {
      name: 'No Products in Your Cart !',
      exact: true,
    });
    this.checkoutButton = page.getByRole('button', { name: /Checkout/ });
  }

  async openCart() {
    await this.page.locator('button[routerlink="/dashboard/cart"]').click();
  }

  product(name: string) {
    return this.page.getByRole('heading', { name, exact: true });
  }

  summaryRow(label: 'Subtotal' | 'Total') {
    return this.page.locator('li').filter({
      has: this.page.getByText(label, { exact: true }),
    });
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
