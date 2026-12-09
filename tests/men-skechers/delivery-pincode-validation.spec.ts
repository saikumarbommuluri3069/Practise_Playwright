// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Cart and Delivery', () => {
  test('Validate delivery availability and pincode input edge cases', async ({ page }) => {
    // 1. Starting fresh, open an in-stock men's Skechers shoe and enter a valid serviceable Indian delivery pincode.
    await page.goto('https://www.tatacliq.com/skechers-men-court-break-double-vented-casual-slipins-shoe/p-mp000000023507480');
    const noThanksButton = page.getByRole('button', { name: 'No, Thanks' });
    if (await noThanksButton.isVisible()) {
      await noThanksButton.click();
    }

    await page.getByText('Change Pincode', { exact: true }).click();
    const pincode = page.getByLabel('Pincode Field');
    await pincode.fill('110001');
    await pincode.press('Enter');
    await expect(pincode).toHaveValue('110001');
    const deliveryEstimate = page.getByText(/Delivery by/i);
    await expect(deliveryEstimate).toBeVisible();

    // 2. Try a non-serviceable but correctly formatted pincode, a pincode with fewer/more than six digits, alphabetic characters, punctuation, and a blank value.
    await pincode.fill('999999');
    await pincode.press('Enter');
    await expect(page.getByText(/not serviceable|not deliverable|delivery unavailable|delivery not available/i)).toBeVisible();
    await expect(deliveryEstimate).not.toBeVisible();

    for (const invalidPincode of ['12345', '1234567', 'abcdef', '12-34!']) {
      await pincode.fill(invalidPincode);
      await pincode.press('Enter');
      await expect(page.getByText(/valid pincode|invalid pincode|six digit|6 digit/i)).toBeVisible();
      await expect(deliveryEstimate).not.toBeVisible();
    }

    await pincode.fill('');
    await pincode.press('Enter');
    await expect(page.getByText(/pincode is required|enter.*pincode|valid pincode/i)).toBeVisible();
    await expect(deliveryEstimate).not.toBeVisible();

    // 3. Try a six-digit pincode with leading/trailing spaces and edit it after a successful lookup.
    await pincode.fill(' 110001 ');
    await pincode.press('Enter');
    await expect(pincode).toHaveValue(/110001/);
    await expect(deliveryEstimate).toBeVisible();

    await pincode.fill('400001');
    await pincode.press('Enter');
    await expect(pincode).toHaveValue('400001');
    await expect(deliveryEstimate).toBeVisible();
  });
});
