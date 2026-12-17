// @ts-check
const { defineConfig, devices } = require('@playwright/test');

// Mặc định test chạy trên server local. Đặt BASE_URL để test trang đã deploy, ví dụ:
//   BASE_URL=https://tthnhung02-abs.github.io/auto_project_ai/ npm run test:e2e
const baseURL = process.env.BASE_URL || 'http://localhost:8080/';

module.exports = defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: 'npx http-server -p 8080 -c-1 -s .',
        url: 'http://localhost:8080/',
        reuseExistingServer: !process.env.CI
      }
});
