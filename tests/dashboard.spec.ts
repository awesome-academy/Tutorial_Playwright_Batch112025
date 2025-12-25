import { expect } from '@playwright/test';
import { test } from './fixtures/login.fixture';

test('Kiểm tra dashboard hiển thị đúng', async ({ loggedInPage }) => {
  await expect(loggedInPage.getByText('Swag Labs')).toBeVisible();
  await expect(loggedInPage.getByText('Products')).toBeVisible();
});

test('verify sauce inventory products', async ({ loggedInPage }) => {
  await expect(loggedInPage.getByText('Products')).toBeVisible();

  const inventoryItems = loggedInPage.locator('[data-test="inventory-item"]');
  await expect(inventoryItems).toHaveCount(6);

  await expect(loggedInPage.getByText('Sauce Labs Backpack')).toBeVisible();
  await expect(loggedInPage.getByText('Sauce Labs Bike Light')).toBeVisible();
  await expect(loggedInPage.getByText('Sauce Labs Fleece Jacket')).toBeVisible();
  await expect(loggedInPage.getByText('Sauce Labs Onesie')).toBeVisible();
  await expect(
    loggedInPage.getByText('Test.allTheThings() T-Shirt (Red)')
  ).toBeVisible();
});

test('add one product to cart', async ({ loggedInPage }) => {
  await loggedInPage.waitForSelector('[data-test="inventory-container"]', {
    state: 'visible',
    timeout: 15000,
  });
  await loggedInPage.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await expect(loggedInPage.getByTestId('shopping-cart-badge')).toHaveText('1');
});

test('cart shows added product', async ({ loggedInPage }) => {
  await loggedInPage.waitForSelector('[data-test="inventory-container"]', {
    state: 'visible',
    timeout: 15000,
  });
  await loggedInPage.getByTestId('add-to-cart-sauce-labs-bike-light').click();
  await loggedInPage.locator('.shopping_cart_link').click();

  await expect(loggedInPage.getByTestId('title')).toHaveText('Your Cart');
  await expect(loggedInPage.getByTestId('cart-quantity-label')).toHaveText('QTY');
  await expect(loggedInPage.getByTestId('cart-desc-label')).toHaveText('Description');

  await expect(loggedInPage.getByTestId('item-quantity')).toHaveText('1');
  await expect(loggedInPage.getByText('Sauce Labs Bike Light')).toBeVisible();
  await expect(loggedInPage.getByTestId('inventory-item-price')).toHaveText('$9.99');

  await expect(loggedInPage.getByTestId('continue-shopping')).toBeVisible();
  await expect(loggedInPage.getByTestId('checkout')).toBeVisible();
});
