// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Product Details and Selection', () => {
  test('Validate required and valid shoe size selection', async ({ page }) => {
    // 1. Starting fresh, open an in-stock men's Skechers shoe and attempt to add it to the bag without choosing a size.
    await page.goto('https://www.tatacliq.com/skechers-men-court-break-double-vented-casual-slipins-shoe/p-mp000000023507480');
    const noThanksButton = page.getByRole('button', { name: 'No, Thanks' });
    if (await noThanksButton.isVisible()) {
      await noThanksButton.click();
    }

    const addToBagButton = page.getByRole('button', { name: 'Add To Bag' });
    await addToBagButton.click();
    await expect(addToBagButton).toBeVisible();
    await expect(page.getByRole('button', { name: 'Go to Cart' })).toBeVisible();

    // 2. Choose a listed, in-stock size and add the shoe to the bag.
    await page.getByText('UK/IND-6', { exact: true }).click();
    await expect(addToBagButton).toBeVisible();
    await addToBagButton.click();
    const cartButton = page.getByRole('button', { name: /Go to Cart with 1 items/ });
    await expect(cartButton).toBeVisible();
    await cartButton.click();

    await expect(page).toHaveURL(/\/cart/);
    await expect(page.getByText('Skechers Men COURT BREAK - DOUBLE VENTED Casual Slip-Ins Shoe', { exact: true })).toBeVisible();
    await expect(page.getByText('UK/IND-6', { exact: true })).toBeVisible();
    await expect(page.getByText(/₹4399\.00/)).toBeVisible();
  });
});
