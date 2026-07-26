import { expect, type Locator, type Page, test } from '@playwright/test';

import { openPlaygroundExample, waitUntilReady } from './playground';

async function dragSliderToValue(page: Page, slider: Locator, value: number) {
  const box = await slider.boundingBox();
  if (!box) {
    throw new Error('Slider was not visible and could not be dragged.');
  }

  const min = Number(await slider.getAttribute('min')) || 0;
  const max = Number(await slider.getAttribute('max')) || 100;
  const currentValue = Number(await slider.inputValue());
  const y = box.y + box.height / 2;
  const startX = box.x + ((currentValue - min) / (max - min)) * box.width;
  const targetX = box.x + ((value - min) / (max - min)) * box.width;

  await page.mouse.move(startX, y);
  await page.mouse.down();
  await page.mouse.move(targetX, y, { steps: 20 });
  await page.mouse.up();

  await slider.focus();
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const currentValue = Number(await slider.inputValue());
    if (currentValue === value) {
      return;
    }

    await page.keyboard.press(currentValue > value ? 'ArrowLeft' : 'ArrowRight');
  }

  throw new Error(`Slider value did not reach ${value}. Current value: ${await slider.inputValue()}`);
}

test('Drag & Drop Sliders changes default value 15 slider to 95', async ({ page }) => {
  await openPlaygroundExample(page, 'Drag & Drop Sliders', 'Slider Demo');

  const sliderContainer = page.getByRole('heading', { name: 'Default value 15' }).locator('..');
  const slider = sliderContainer.getByRole('slider');
  const rangeValue = sliderContainer.getByRole('status');

  await waitUntilReady(slider);
  await expect(rangeValue).toHaveText('15', { timeout: 30_000 });

  await dragSliderToValue(page, slider, 95);

  await expect(rangeValue).toHaveText('95');
});