import test, { expect } from '../fixtures/testFixtures';
import testData from '../test-data/test-data.json';

const user = testData.users[0];
const checkout = testData.checkout;

test('Order Item verification - Regression', async ({ loginPage, productsPage, cartPage, checkoutPage }) => {
  test.info().annotations.push({ type: 'Type', description: 'Regression' });
  test.info().annotations.push({ type: 'Description', description: 'Login, add an item, checkout and verify order success' });

  await loginPage.goto();
  await loginPage.login(user.username, user.password);

  await productsPage.addFirstItemToCart();
  await productsPage.gotoCart();

  await cartPage.checkout();

  await checkoutPage.fillCheckoutForm(checkout.firstName, checkout.lastName, checkout.postalCode);
  await checkoutPage.finishOrder();

  await expect(checkoutPage.successHeader()).toHaveText('Thank you for your order!');
});
