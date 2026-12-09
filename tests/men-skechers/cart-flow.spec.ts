// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Cart and Delivery', () => {
  test("Add a men's Skechers shoe to bag and verify cart consistency", async ({ page }) => {
    // 1. Starting fresh, select an available size for a men's Skechers shoe and add it to the bag once.
    await page.goto('https://www.tatacliq.com/skechers-men-court-break-double-vented-casual-slipins-shoe/p-mp000000023507480');
    const noThanksButton = page.getByRole('button', { name: 'No, Thanks' });
    if (await noThanksButton.isVisible()) {
      await noThanksButton.click();
    }

    await page.getByText('UK/IND-6', { exact: true }).click();
    await page.getByRole('button', { name: 'Add To Bag' }).click();
    const cartButton = page.getByRole('button', { name: /Go to Cart with 1 items/ });
    await expect(cartButton).toBeVisible();

    // 2. Open the cart and refresh the page.
    await cartButton.click();
    await expect(page).toHaveURL(/\/cart/);
    const productName = page.getByText('Skechers Men COURT BREAK - DOUBLE VENTED Casual Slip-Ins Shoe', { exact: true });
    await expect(productName).toBeVisible();
    await expect(page.getByText('UK/IND-6', { exact: true })).toBeVisible();
    await expect(page.getByText(/₹4399\.00/)).toBeVisible();
    await expect(page.getByText(/Bag Subtotal/)).toBeVisible();

    await page.reload();
    await expect(productName).toBeVisible();
    await expect(page.getByText('UK/IND-6', { exact: true })).toBeVisible();
    await expect(page.getByText(/₹4399\.00/)).toBeVisible();

    // 3. Remove the item from the cart.
    await page.getByText('Remove', { exact: true }).click();
    await expect(page.getByText(/Your bag is empty/i)).toBeVisible();
  });
});
