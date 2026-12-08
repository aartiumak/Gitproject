import { Locator, Page } from '@playwright/test';

export interface PaymentDetails {
  cardNumber: string;
  expiryMonth: string;
  expiryDay: string;
  cvv: string;
  cardholderName: string;
}

export class PaymentPage {
  page: Page;
  paymentMethodHeading: Locator;
  cardNumber: Locator;
  expiryMonth: Locator;
  expiryDay: Locator;
  cvv: Locator;
  cardholderName: Locator;

  constructor(page: Page) {
    this.page = page;
    this.paymentMethodHeading = page.getByText('Payment Method', { exact: true });
    const expiryField = page.locator('.field').filter({ hasText: 'Expiry Date' });

    this.cardNumber = page
      .locator('.field')
      .filter({ hasText: 'Credit Card Number' })
      .locator('input');
    this.expiryMonth = expiryField.locator('select').nth(0);
    this.expiryDay = expiryField.locator('select').nth(1);
    this.cvv = page
      .locator('.field')
      .filter({ hasText: 'CVV Code' })
      .locator('input');
    this.cardholderName = page
      .locator('.field')
      .filter({ hasText: 'Name on Card' })
      .locator('input');
  }

  async fillPaymentDetails(details: PaymentDetails) {
    await this.cardNumber.fill(details.cardNumber);
    await this.expiryMonth.selectOption(details.expiryMonth);
    await this.expiryDay.selectOption(details.expiryDay);
    await this.cvv.fill(details.cvv);
    await this.cardholderName.fill(details.cardholderName);
  }
}
