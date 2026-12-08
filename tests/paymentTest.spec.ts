import { expect, test } from '@playwright/test';
import { CartPage } from '../pages/cartPage';
import { LoginPage } from '../pages/loginPage';
import { PaymentPage } from '../pages/paymentPage';
import loginData from '../testdata/login.json';
import paymentData from '../testdata/payment.json';

const productName = 'ADIDAS ORIGINAL';

test.describe('Payment page', () => {
  test('opens checkout and accepts payment details', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.launchUrl(loginData.url);
    await loginPage.loginIntoApplication(loginData.email, loginData.password);
    await expect(loginPage.LoginPageIdentifier).toBeVisible();

    const productCard = page.locator('.card').filter({
      has: page.getByRole('heading', { name: productName, exact: true }),
    });
    await productCard.getByRole('button', { name: 'Add To Cart' }).click();

    const cartPage = new CartPage(page);
    await cartPage.openCart();
    await cartPage.checkout();

    const paymentPage = new PaymentPage(page);
    await expect(paymentPage.paymentMethodHeading).toBeVisible();
    await expect(page.getByText(productName, { exact: true })).toBeVisible();

    await paymentPage.fillPaymentDetails(paymentData);

    await expect(paymentPage.cardNumber).toHaveValue(paymentData.cardNumber);
    await expect(paymentPage.expiryMonth).toHaveValue(paymentData.expiryMonth);
    await expect(paymentPage.expiryDay).toHaveValue(paymentData.expiryDay);
    await expect(paymentPage.cvv).toHaveValue(paymentData.cvv);
    await expect(paymentPage.cardholderName).toHaveValue(paymentData.cardholderName);
  });
});
