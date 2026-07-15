import { expect, type Page } from '@playwright/test';

const playgroundUrl = 'https://www.testmuai.com/selenium-playground/';

export async function openPlaygroundExample(page: Page, linkName: string, headingName: string) {
  await page.goto(playgroundUrl, { waitUntil: 'domcontentloaded' });
  await dismissCookieBanner(page);

  const exampleLink = page.getByRole('link', { name: linkName });
  await waitUntilReady(exampleLink);
  await exampleLink.click();
  await page.waitForLoadState('domcontentloaded');
  await dismissCookieBanner(page);

  await expect(page.getByRole('heading', { name: headingName })).toBeVisible();
}

export async function dismissCookieBanner(page: Page) {
  const allowAllButton = page.getByRole('button', { name: 'Allow all' });
  if (await allowAllButton.isVisible({ timeout: 5_000 }).catch(() => false)) {
    await allowAllButton.click();
    await expect(allowAllButton).toBeHidden({ timeout: 5_000 }).catch(() => undefined);
  }
}

export async function waitUntilReady(locator: import('@playwright/test').Locator) {
  await expect(locator).toBeVisible({ timeout: 30_000 });
  await expect(locator).toBeEnabled({ timeout: 30_000 });
  await locator.scrollIntoViewIfNeeded();
}