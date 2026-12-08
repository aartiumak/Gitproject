import { expect, test } from '@playwright/test';
import { CartPage } from '../pages/cartPage';
import { LoginPage } from '../pages/loginPage';
import loginData from '../testdata/login.json';

const productName = 'ADIDAS ORIGINAL';

test.describe('Cart page', () => {
  test('shows the product added to the cart and its totals', async ({ page }) => {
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

    await expect(cartPage.heading).toBeVisible();
    await expect(cartPage.product(productName)).toBeVisible();
    await expect(cartPage.summaryRow('Subtotal')).toContainText('$11500');
    await expect(cartPage.summaryRow('Total')).toContainText('$11500');
    await expect(cartPage.checkoutButton).toBeEnabled();
  });
});
