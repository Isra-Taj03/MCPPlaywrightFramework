import test, { expect } from '../fixtures/testFixtures';
import testData from '../test-data/test-data.json';

const user = testData.users[0];

test('Login Verification - Smoke', async ({ loginPage, productsPage }) => {
  test.info().annotations.push({ type: 'Type', description: 'Smoke' });
  test.info().annotations.push({ type: 'Description', description: 'Verify a user can log in using valid credentials' });

  await loginPage.goto();
  await loginPage.login(user.username, user.password);

  // assertion in test as per guidelines
  await expect(productsPage.page.locator('.inventory_list')).toBeVisible();
});
