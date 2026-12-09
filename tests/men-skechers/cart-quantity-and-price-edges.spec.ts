// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Cart and Delivery', () => {
  test('Check cart quantity limits and price updates', async ({ page }) => {
    // 1. Starting fresh, add one in-stock men's Skechers shoe and use cart quantity controls to increase quantity and then decrease it.
    await page.goto('https://www.tatacliq.com/skechers-men-court-break-double-vented-casual-slipins-shoe/p-mp000000023507480');
    const noThanksButton = page.getByRole('button', { name: 'No, Thanks' });
    if (await noThanksButton.isVisible()) {
      await noThanksButton.click();
    }

    await page.getByText('UK/IND-6', { exact: true }).click();
    await page.getByRole('button', { name: 'Add To Bag' }).click();
    await page.getByRole('button', { name: /Go to Cart with 1 items/ }).click();

    const getBagSubtotal = async (): Promise<number> => {
      const cartText = await page.locator('body').innerText();
      const subtotalMatch = cartText.match(/Bag Subtotal\s*₹([\d,]+(?:\.\d{2})?)/);
      if (!subtotalMatch) {
        throw new Error('Cart subtotal was not displayed.');
      }
      return Number(subtotalMatch[1].replace(/,/g, ''));
    };

    const oneItemSubtotal = await getBagSubtotal();
    await page.getByText('1', { exact: true }).click();
    await page.getByText('2', { exact: true }).click();
    await page.getByRole('button', { name: 'Done' }).click();
    await expect(page.getByText('2', { exact: true })).toBeVisible();
    const twoItemSubtotal = await getBagSubtotal();
    expect(twoItemSubtotal).toBeGreaterThan(oneItemSubtotal);

    await page.getByText('2', { exact: true }).click();
    await page.getByText('1', { exact: true }).click();
    await page.getByRole('button', { name: 'Done' }).click();
    await expect(page.getByText('1', { exact: true })).toBeVisible();
    expect(await getBagSubtotal()).toBe(oneItemSubtotal);

    // 2. Try the minimum quantity boundary and, if the UI permits direct entry, a non-numeric, zero, negative, or unusually large quantity.
    await page.getByText('1', { exact: true }).click();
    await expect(page.getByText('1', { exact: true })).toBeVisible();
    await expect(page.getByText('5', { exact: true })).toBeVisible();
    await expect(page.getByText('0', { exact: true })).toHaveCount(0);
    await expect(page.getByText('-1', { exact: true })).toHaveCount(0);
    await page.getByRole('button', { name: 'Done' }).click();

    // 3. If product price or stock changes while the item is in the cart, revisit or refresh the cart.
    await page.reload();
    await expect(page.getByText('Skechers Men COURT BREAK - DOUBLE VENTED Casual Slip-Ins Shoe', { exact: true })).toBeVisible();
    await expect(page.getByText('UK/IND-6', { exact: true })).toBeVisible();
    await expect(page.getByText(/₹4399\.00/)).toBeVisible();
    expect(await getBagSubtotal()).toBe(oneItemSubtotal);

    await page.getByText('Remove', { exact: true }).click();
    await expect(page.getByText(/Your bag is empty/i)).toBeVisible();
  });
});
