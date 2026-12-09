// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Search, Listing, and Filters', () => {
  test("Filter the Skechers listing to men's footwear", async ({ page }) => {
    // 1. Starting fresh, open the Skechers brand listing and inspect the product count and filter sections.
    await page.goto('https://www.tatacliq.com/skechers/c-mbh13f00073');
    const noThanksButton = page.getByRole('button', { name: 'No, Thanks' });
    if (await noThanksButton.isVisible()) {
      await noThanksButton.click();
    }

    await expect(page.getByRole('heading', { name: 'Online Skechers Products' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Category accordian' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Size accordian' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Colour accordian' })).toBeVisible();

    // 2. Apply the men's department/category and a men's footwear category when those options are available.
    await page.getByRole('button', { name: 'Category accordian' }).click();
    const menCategory = page.locator('#l2FilterDiv-1');
    await expect(menCategory).toBeVisible();
    await menCategory.click();
    await expect(page.getByRole('button', { name: 'remove category' })).toBeVisible();
    const resultCards = page.locator('a.ProductModule__base');
    await expect(resultCards.first()).toBeVisible();
    await expect(resultCards.first()).toContainText(/Skechers/i);

    // 3. Apply a compatible men's shoe size and color filter, then remove one filter.
    await page.getByRole('button', { name: 'Size accordian' }).click();
    const sizeOption = page.getByRole('radio', { name: /^UK\/IND-8 filter option/ });
    await expect(sizeOption).toBeVisible();
    await sizeOption.click();
    await page.getByRole('button', { name: 'Colour accordian' }).click();
    const colorOption = page.getByRole('radio', { name: 'Black colour' });
    await expect(colorOption).toBeVisible();
    await colorOption.click();
    await expect(resultCards.first()).toBeVisible();
    await expect(resultCards.first()).toContainText(/Skechers/i);

    await colorOption.click();
    await expect(sizeOption).toBeVisible();
    await expect(resultCards.first()).toBeVisible();
  });
});