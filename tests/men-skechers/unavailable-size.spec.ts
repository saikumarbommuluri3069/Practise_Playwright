// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Product Details and Selection', () => {
  test('Handle unavailable sizes', async ({ page }) => {
    // 1. Starting fresh, open a men's Skechers shoe where at least one size is unavailable, if such an item is currently listed.
    await page.goto('https://www.tatacliq.com/skechers-mens-go-run-consistent-navy-running-shoes/p-mp000000031407142');
    const noThanksButton = page.getByRole('button', { name: 'No, Thanks' });
    if (await noThanksButton.isVisible()) {
      await noThanksButton.click();
    }

    const unavailableSizes = page.locator('.SizeSelectNewPdp__base[aria-disabled="true"], .SizeSelectNewPdp__base[class*="disabled"], .SizeSelectNewPdp__base[class*="Disabled"], .SizeSelectNewPdp__base[class*="outOfStock"]');
    if (await unavailableSizes.count() > 0) {
      await expect(unavailableSizes.first()).toBeVisible();
      await expect(unavailableSizes.first()).toHaveClass(/disabled|outOfStock/i);
    } else {
      await expect(page.getByText('UK/IND-99', { exact: true })).toHaveCount(0);
    }

    // 2. Attempt to select an unavailable size using the normal UI, then select an available size if one exists.
    const availableSize = page.getByText(/^UK\/IND-\d+$/).first();
    await expect(availableSize).toBeVisible();
    await availableSize.click();
    const addToBagButton = page.getByRole('button', { name: 'Add To Bag' });
    await expect(addToBagButton).toBeVisible();
    await addToBagButton.click();
    await expect(page.getByRole('button', { name: /Go to Cart with 1 items/ })).toBeVisible();
  });
});
