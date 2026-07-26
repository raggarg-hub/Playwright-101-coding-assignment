import { defineConfig, devices } from '@playwright/test';

const buildName = process.env.LT_BUILD_NAME ?? `Playwright 101 Assignment - ${new Date().toISOString()}`;
const username = process.env.LT_USERNAME;
const accessKey = process.env.LT_ACCESS_KEY;
const playwrightClientVersion = process.env.LT_PLAYWRIGHT_VERSION ?? require('@playwright/test/package.json').version;
const runOnLambdaTest = (process.env.PLAYWRIGHT_TARGET ?? 'lambdatest').toLowerCase() !== 'local';

function lambdaTestEndpoint(browserName: string, browserVersion: string, platform: string) {
  if (!username || !accessKey) {
    throw new Error('Set LT_USERNAME and LT_ACCESS_KEY before running tests on LambdaTest.');
  }

  const capabilities = {
    browserName,
    browserVersion,
    'LT:Options': {
      platform,
      build: buildName,
      name: `${platform} - ${browserName}`,
      user: username,
      accessKey,
      network: true,
      video: true,
      visual: true,
      console: true,
      playwrightClientVersion,
      tunnel: false
    }
  };

  return `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`;
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  timeout: 80_000,
  expect: {
    timeout: 30_000
  },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.testmuai.com/selenium-playground/',
    actionTimeout: 30_000,
    navigationTimeout: 60_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'on'
  },
  projects: [
    ...(runOnLambdaTest
      ? [
          {
            name: 'Windows 10 - Chromium',
            use: {
              ...devices['Desktop Chrome'],
              connectOptions: {
                wsEndpoint: lambdaTestEndpoint('Chrome', 'latest', 'Windows 10')
              }
            }
          },
          {
            name: 'Windows 10 - Firefox',
            use: {
              ...devices['Desktop Firefox'],
              connectOptions: {
                wsEndpoint: lambdaTestEndpoint('pw-firefox', 'latest', 'Windows 10')
              }
            }
          }
        ]
      : [
          {
            name: 'Local Chromium',
            use: {
              ...devices['Desktop Chrome']
            }
          },
          {
            name: 'Local Firefox',
            use: {
              ...devices['Desktop Firefox']
            }
          }
        ])
  ]
});
