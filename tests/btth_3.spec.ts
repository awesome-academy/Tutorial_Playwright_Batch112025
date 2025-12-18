import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com/';
const STANDARD_USER = {
  username: 'standard_user',
  password: 'secret_sauce',
};

// Login before each test
test.beforeEach(async ({ page }) => {
  await page.goto(BASE_URL);
  await page.fill('#user-name', STANDARD_USER.username);
  await page.fill('#password', STANDARD_USER.password);
  await Promise.all([
    page.waitForURL('**/inventory.html', { timeout: 20000 }),
    page.click('#login-button'),
  ]);
  // Wait for inventory container to render (robust selector)
  await page.waitForSelector('[data-test="inventory-container"]', { state: 'visible', timeout: 15000 });
  // Ensure at least one product is rendered before proceeding
  await page.locator('[data-test="inventory-item-name"]').first().waitFor({ state: 'visible', timeout: 15000 });
});

// Logout and capture screenshot on failure after each test
test.afterEach(async ({ page }, testInfo) => {
  // Capture screenshot on failure
  if (testInfo.status !== testInfo.expectedStatus) {
    const screenshotPath = testInfo.outputPath('failure.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });
  }

  // Attempt logout if still logged in
  try {
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click({ timeout: 3000 });
  } catch (e) {
    // Ignore logout errors (e.g., already logged out)
  }
});

test.describe('SauceDemo login flows', () => {
  test('URL should contain /inventory after login', async ({ page }) => {
    await expect(page).toHaveURL(/\/inventory/);
  });

  test('First product name should match expected', async ({ page }) => {
    const firstProduct = page.getByTestId('inventory-item-name').first();
    await expect(firstProduct).toBeVisible({ timeout: 15000 });
    await expect(firstProduct).toHaveText('Sauce Labs Backpack');
  });
});

// Demo thứ tự hook và screenshot khi fail
test.describe('Hook order demo', () => {
  test.beforeAll(() => {
    console.log('Bắt đầu chạy nhóm test');
  });

  test.afterAll(() => {
    console.log('Kết thúc nhóm test');
  });

  test('should intentionally fail to trigger afterEach screenshot', async ({ page }) => {
    // Mark as expected to fail so suite stays green while still demonstrating afterEach behavior
    test.fail();
    // Cố tình sai: tên sản phẩm đầu tiên không khớp
    const firstProduct = page.getByTestId('inventory-item-name').first();
    // Đảm bảo phần tử đã hiển thị để lỗi là do sai text, không phải không tìm thấy
    await expect(firstProduct).toBeVisible();
    await expect(firstProduct).toHaveText('This will fail');
  });

  test('should still verify inventory URL (pass case)', async ({ page }) => {
    await expect(page).toHaveURL(/\/inventory/);
  });
});

// Nhóm A – Kiểm tra sản phẩm
test.describe('Group A - Products', () => {
  test.beforeEach(async ({ page }) => {
    // Đảm bảo đang ở trang inventory
    await page.waitForURL('**/inventory.html');
  });

  test('should have six products listed', async ({ page }) => {
    const products = page.locator('[data-test="inventory-item"]');
    await expect(products).toHaveCount(6);
  });

  test('should show product names and prices', async ({ page }) => {
    const firstItem = page.locator('[data-test="inventory-item"]').first();
    await expect(firstItem.getByTestId('inventory-item-name')).toBeVisible();
    await expect(firstItem.getByTestId('inventory-item-price')).toBeVisible();
  });
});

// Nhóm B – Kiểm tra giỏ hàng
test.describe('Group B - Cart', () => {
  test.beforeEach(async ({ page }) => {
    // Đảm bảo đang ở inventory và thêm 1 sản phẩm vào giỏ
    await page.waitForURL('**/inventory.html');
    const firstAddButton = page.locator('[data-test^="add-to-cart-"]').first();
    await firstAddButton.click();
  });

  test('cart badge should show 1 after adding', async ({ page }) => {
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
  });

  test('cart page should contain added product', async ({ page }) => {
    // Mở giỏ hàng
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/\/cart\.html$/);

    const cartItems = page.locator('[data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(1, { timeout: 10000 });
    const firstCartName = cartItems.first().getByTestId('inventory-item-name');
    await expect(firstCartName).toBeVisible({ timeout: 5000 });
    await expect(firstCartName).toContainText('Sauce Labs');
  });
});
