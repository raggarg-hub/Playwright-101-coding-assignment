import { expect, type Locator, test } from '@playwright/test';

import { openPlaygroundExample, waitUntilReady } from './playground';

const requiredFieldMessagePattern = /please|fill|required|select/i;

async function expectFormValidity(submitButton: Locator, isValid: boolean) {
  await expect
    .poll(async () => submitButton.evaluate((button: HTMLButtonElement) => button.closest('form')?.checkValidity()))
    .toBe(isValid);
}

async function expectFirstInvalidFieldMessage(submitButton: Locator) {
  await expect
    .poll(
      async () =>
        submitButton.evaluate(
          (button: HTMLButtonElement) => button.closest('form')?.querySelector<HTMLInputElement>(':invalid')?.validationMessage ?? ''
        ),
      { timeout: 10_000 }
    )
    .toMatch(requiredFieldMessagePattern);
}

test('Input Form Submit validates required fields and submits completed form', async ({ page }) => {
  await openPlaygroundExample(page, 'Input Form Submit', 'Form Demo');

  const nameInput = page.getByRole('textbox', { name: 'Name' });
  const emailInput = page.getByRole('textbox', { name: 'Email*' });
  const passwordInput = page.getByRole('textbox', { name: 'Password*' });
  const companyInput = page.getByRole('textbox', { name: 'Company' });
  const websiteInput = page.getByRole('textbox', { name: 'Website' });
  const countrySelect = page.getByRole('combobox');
  const cityInput = page.getByRole('textbox', { name: 'City', exact: true });
  const address1Input = page.getByRole('textbox', { name: 'Address 1' });
  const address2Input = page.getByRole('textbox', { name: 'Address 2' });
  const stateInput = page.getByRole('textbox', { name: 'City* State*' });
  const zipInput = page.getByRole('textbox', { name: 'Zip Code*' });

  const submitButton = page.getByRole('button', { name: 'Submit' });
  await waitUntilReady(submitButton);
  await expectFormValidity(submitButton, false);
  await submitButton.evaluate((button: HTMLButtonElement) => button.closest('form')?.reportValidity());
  await expectFirstInvalidFieldMessage(submitButton);

  await nameInput.fill('Ragini Garg');
  await emailInput.fill('rag.garg@example.com');
  await passwordInput.fill('SecurePass123!');
  await companyInput.fill('Deloitte');
  await websiteInput.fill('https://example.com');
  await countrySelect.selectOption({ label: 'United States' });
  await cityInput.fill('New York');
  await address1Input.fill('123 Test Street');
  await address2Input.fill('Suite 500');
  await stateInput.fill('New York');
  await zipInput.fill('10001');

  await expectFormValidity(submitButton, true);
  await submitButton.click();

  await expect(page.getByText('Thanks for contacting us, we will get back to you shortly.')).toBeVisible({ timeout: 30_000 });
});