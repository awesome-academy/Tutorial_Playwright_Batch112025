import { test as base, expect, type Browser, type Page } from '@playwright/test';
import fs from 'fs/promises';
import path from 'path';

interface OrangeFixtures {
  loggedInPage: Page;
}

const STORAGE_STATE = path.join(process.cwd(), 'tests/.auth/auth.json');
const LOGIN_URL = 'https://www.saucedemo.com/';
const INVENTORY_URL = `${LOGIN_URL}inventory.html`;

let authReady: Promise<void> | null = null;

async function createFreshStorageState(browser: Browser): Promise<void> {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(LOGIN_URL, { waitUntil: 'networkidle' });
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await Promise.all([
    page.waitForURL('**/inventory.html', { timeout: 20000 }),
    page.getByRole('button', { name: 'Login' }).click(),
  ]);
  await page.waitForSelector('[data-test="inventory-container"]', { state: 'visible', timeout: 15000 });
  await page.locator('[data-test="inventory-item-name"]').first().waitFor({ state: 'visible', timeout: 15000 });
  await fs.mkdir(path.dirname(STORAGE_STATE), { recursive: true });
  await context.storageState({ path: STORAGE_STATE });
  await context.close();
}

async function ensureStorageState(browser: Browser): Promise<void> {
  if (!authReady) {
    authReady = createFreshStorageState(browser);
  }
  await authReady;
}

export const test = base.extend<OrangeFixtures>({
  loggedInPage: async ({ browser }, use) => {
    await ensureStorageState(browser);

    const context = await browser.newContext({ storageState: STORAGE_STATE });
    const page = await context.newPage();

    await page.goto(INVENTORY_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-test="inventory-container"]', { state: 'visible', timeout: 15000 });
    await page.locator('[data-test="inventory-item-name"]').first().waitFor({ state: 'visible', timeout: 15000 });

    await use(page);
    await context.close();
  },
});

export const expectLoggedIn = expect;
