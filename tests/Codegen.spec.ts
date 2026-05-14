/*import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.getByLabel('Select the department you').selectOption('search-alias=electronics');
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('');
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('iphon');
  await page.getByRole('button', { name: 'iphone 17 pro', exact: true }).click();
  await expect(page.getByText('"iphone 17 pro"')).toBeVisible();
  await expect(page.getByText('Brands', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Apply the filter Apple to' }).click();
  await expect(page.getByText('Apple').nth(5)).toBeVisible();
  await expect(page.locator('#a-autoid-1-announce')).toBeVisible();
  await page.locator('#a-autoid-1-announce').click();
  await expect(page.locator('#a-autoid-2-announce')).toBeVisible();
  await expect(page.locator('#a-autoid-2-announce')).toBeVisible();
  await page.locator('#a-autoid-2-announce').click();
  await expect(page.getByRole('link', { name: 'items in cart' })).toBeVisible();
  await page.getByRole('link', { name: 'items in cart' }).click();
  await expect(page.getByRole('heading', { name: 'Shopping Cart' })).toBeVisible();
  await page.waitForTimeout(5000);
});*/

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.waitForTimeout(5000);
  await page.goto('https://www.myntra.com/');
  await expect(page.locator('#desktop-header-cnt').getByRole('link', { name: 'Men', exact: true })).toBeVisible();
  await page.waitForTimeout(5000);
  await page.getByRole('link', { name: 'T-Shirts', exact: true }).click();
  await expect(page.getByText('FILTERS')).toBeVisible();
  await page.locator('.common-checkboxIndicator').first().click();
  await page.waitForTimeout(5000);
  await page.locator('li:nth-child(7) > .vertical-filters-label > .common-checkboxIndicator').click();
  await expect(page.getByRole('link', { name: 'Tommy Hilfiger Men Solid Polo Collar T-shirt Tommy Hilfiger Men Solid Polo' })).toBeVisible();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Tommy Hilfiger Men Solid Polo Collar T-shirt Tommy Hilfiger Men Solid Polo' }).click();
  const page1 = await page1Promise;
  await expect(page1.getByRole('heading', { name: 'Tommy Hilfiger' })).toBeVisible();
  await expect(page1.getByText('ADD TO BAG')).toBeVisible();
  await page1.getByRole('button', { name: 'L', exact: true }).click();
  await page1.getByText('ADD TO BAG').click();
  await expect(page1.locator('.myntraweb-sprite.desktop-iconBag')).toBeVisible();
  await page1.getByText('Bag', { exact: true }).click();
  await expect(page1.getByRole('button', { name: 'PLACE ORDER' })).toBeVisible();
  await expect(page1.getByRole('link', { name: 'image' }).nth(1)).toBeVisible();
  const page2Promise = page1.waitForEvent('popup');
  await page1.getByRole('link', { name: 'image' }).nth(1).click();
  const page2 = await page2Promise;
  await page2.getByRole('button', { name: '-40gm Rs. 237' }).click();
  await expect(page2.locator('.myntraweb-sprite.pdp-whiteBag')).toBeVisible();
  await page2.getByText('ADD TO BAG').click();
  await expect(page2.locator('.myntraweb-sprite.desktop-iconBag')).toBeVisible();
  await page2.locator('.myntraweb-sprite.desktop-iconBag').click();
  await expect(page2.getByRole('button', { name: 'PLACE ORDER' })).toBeVisible();
  await page.waitForTimeout(5000);
});