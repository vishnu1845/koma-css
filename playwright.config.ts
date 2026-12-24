import { defineConfig, devices } from '@playwright/test';

// Tests the finished build, the same files that go to the host.
// Set CHROME_PATH to use a Chrome that is already installed.
const launchOptions = { executablePath: process.env['CHROME_PATH'] };

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  reporter: 'line',
  use: { baseURL: 'http://localhost:4310' },
  webServer: {
    command: 'node scripts/serve.mjs',
    env: { PORT: '4310' },
    url: 'http://localhost:4310',
    reuseExistingServer: false,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], launchOptions } },
    { name: 'phone', use: { ...devices['Pixel 7'], viewport: { width: 360, height: 740 }, launchOptions } },
    { name: 'firefox', use: devices['Desktop Firefox'] },
    { name: 'webkit', use: devices['Desktop Safari'] },
  ],
});
