# Playwright 101 Coding Assignment

This repository contains three Playwright TypeScript specs for the TestMu AI Selenium Playground. The tests are configured to run in parallel on the LambdaTest Cloud Playwright Grid across two browser/OS combinations:

- Windows 10, Chromium
- Windows 10, Firefox

LambdaTest capabilities are enabled for network logs, video recording, screenshots/visual logs, and console logs. Playwright video recording is also enabled so execution videos are attached to the generated HTML report.

The default test command runs on LambdaTest. Local scripts are also available for fast validation and test discovery without consuming LambdaTest automation minutes.

## Test Scenarios

- `tests/simple-form-demo.spec.ts` opens the Simple Form Demo, enters `Welcome to TestMu AI`, clicks **Get Checked Value**, and validates the displayed message.
- `tests/drag-drop-sliders.spec.ts` opens Drag & Drop Sliders and drags the **Default value 15** slider until the displayed range value is `95`.
- `tests/input-form-submit.spec.ts` opens Input Form Submit, validates the browser required-field error, fills all fields, selects **United States** by visible text, submits the form, and validates the success message.

## Shared Test Helpers

`tests/playground.ts` contains shared helpers used by the specs to keep each test focused on its scenario. It opens the Selenium Playground through the configured Playwright `baseURL`, dismisses the cookie banner when present, navigates to the requested example, waits for the expected page heading, and provides `waitUntilReady` for visible, enabled elements before interacting with them.

The specs use Playwright web-first assertions instead of fixed sleeps, so the tests wait for the expected UI state and fail with clearer errors when a control does not reach the requested value.

## Prerequisites

- Node.js 18 or newer
- npm
- LambdaTest username and access key

## Setup

Install dependencies:

```powershell
npm install
```

Set LambdaTest credentials in the current PowerShell session:

```powershell
$env:LT_USERNAME = 'your_lambdatest_username'
$env:LT_ACCESS_KEY = 'your_lambdatest_access_key'
$env:LT_BUILD_NAME = 'Playwright 101 Assignment'
```

You can also copy `.env.example` to `.env` for local reference, but the scripts read credentials from environment variables.

## Run Tests

Run all tests in parallel on LambdaTest:

```powershell
npm test
```

Run the same tests locally without LambdaTest:

```powershell
npm run test:local
```

List the tests locally without running browsers or requiring LambdaTest credentials:

```powershell
npm run test:list
```

List the LambdaTest projects. This still requires `LT_USERNAME` and `LT_ACCESS_KEY` because the cloud projects are loaded from the LambdaTest configuration:

```powershell
npm run test:list:cloud
```

Run a TypeScript compile check:

```powershell
npm run typecheck
```

Open the HTML report after a run:

```powershell
npm run report
```

The HTML report includes Playwright video attachments for each executed test.

## LambdaTest Capabilities

The cloud capabilities are configured in `playwright.config.ts`:

- `network: true`
- `video: true`
- `visual: true`
- `console: true`

These options enable the requested network logs, video recordings, screenshots/visual logs, and console logs during execution on LambdaTest.