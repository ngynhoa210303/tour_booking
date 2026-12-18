import { type Page } from '@playwright/test';
import NavBar from './components/navBar';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Lớp cha cho mọi Page Object của hệ thống Tour Booking (User & Admin portals).
 * Kế thừa cấu trúc từ base playwright-bdd-template.
 */
export abstract class BasePage {
  public baseUrl = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
  public adminUrl = (process.env.ADMIN_URL || 'http://localhost:3001').replace(/\/$/, '');

  constructor(public readonly page: Page) {}

  get toast_message() {
    return this.page.locator("div.bg-emerald-50, [role='status']").first();
  }

  get alert_error() {
    return this.page.locator("div.bg-red-50, p.bg-red-50").first();
  }

  get navBar() {
    return new NavBar(this.page);
  }

  async open(path: string, portal: 'user' | 'admin' = 'user') {
    const origin = portal === 'admin' ? this.adminUrl : this.baseUrl;
    const normalized = path.startsWith('/') ? path : `/${path}`;
    await this.page.goto(`${origin}${normalized}`, { waitUntil: 'load' });
    await this.page.waitForLoadState('networkidle').catch(() => {});
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle').catch(() => {});
  }

  async reloadPage() {
    await this.page.reload({ waitUntil: 'domcontentloaded' });
  }

  async clickButton(buttonName: string) {
    await this.page.getByRole('button', { name: buttonName }).first().click();
  }
}
