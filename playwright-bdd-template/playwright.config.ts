import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import dotenv from 'dotenv';

dotenv.config();

/**
 * playwright-bdd: đọc file .feature + step definitions -> sinh file spec vào thư mục .features-gen
 * - features: nơi chứa kịch bản Gherkin
 * - steps   : fixtures (bắt buộc đứng đầu) + toàn bộ step definitions
 */
const testDir = defineBddConfig({
  features: 'tests/features/**/*.feature',
  steps: ['tests/fixtures/fixtures.ts', 'tests/steps/**/*.ts'],
});

export default defineConfig({
  testDir,
  timeout: 10 * 60 * 1000, // 10 phút / test (các luồng đồng bộ dữ liệu Excel chạy lâu)
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    baseURL: process.env.BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },

  projects: [
    // Chạy thường ngày
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },

    // Scenario gắn tag @parallel -> chạy song song nhiều worker
    { name: 'parallel', grep: /@parallel/, use: { ...devices['Desktop Chrome'] } },

    // Scenario gắn tag @serial -> chạy tuần tự (dữ liệu phụ thuộc nhau)
    { name: 'serial', grep: /@serial/, fullyParallel: false, use: { ...devices['Desktop Chrome'] } },
  ],
});
