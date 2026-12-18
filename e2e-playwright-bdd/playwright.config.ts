import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import dotenv from 'dotenv';

dotenv.config();

/**
 * playwright-bdd: đọc file .feature + step definitions -> sinh file spec vào .features-gen
 * Xây dựng trên base playwright-bdd-template cho hệ thống Đặt tour du lịch trực tuyến & Trợ lý ảo AI.
 */
const testDir = defineBddConfig({
  features: 'tests/features/**/*.feature',
  steps: ['tests/fixtures/fixtures.ts', 'tests/steps/**/*.ts'],
});

export default defineConfig({
  testDir,
  timeout: 90_000,
  expect: { timeout: 12_000 },
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    channel: 'chrome',
    headless: true,
    viewport: { width: 1440, height: 900 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'parallel', grep: /@parallel/, use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'serial', grep: /@serial/, fullyParallel: false, use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
  ],
});
