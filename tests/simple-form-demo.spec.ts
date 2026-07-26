import { expect, test } from '@playwright/test';

import { openPlaygroundExample, waitUntilReady } from './playground';

test('Simple Form Demo displays the entered message', async ({ page }) => {
  await openPlaygroundExample(page, 'Simple Form Demo', 'Simple Form Demo');

  await expect(page).toHaveURL(/simple-form-demo/);

  const message = 'Welcome to TestMu AI';
  const messageInput = page.getByRole('textbox', { name: 'Please enter your Message' });
  await waitUntilReady(messageInput);

  await messageInput.fill(message);
  await page.getByRole('button', { name: 'Get Checked Value' }).click();

  await expect(page.locator('#message')).toHaveText(message);
});