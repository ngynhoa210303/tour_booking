import { type Page } from '@playwright/test';
import NavBar from './components/navBar';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Lớp cha cho MỌI trang (Page).
 * Chứa: baseUrl, toast, navBar và các hàm tiện ích dùng chung.
 * Trang con chỉ cần: extends BasePage + override open().
 */
export abstract class BasePage {
  public baseUrl = process.env.BASE_URL || '';

  constructor(public readonly page: Page) { }

  // ===== Locators dùng chung =====
  get toast_message() {
    return this.page.locator("//div[@role='alert']//span[contains(@class,'p-toast-summary')]");
  }
  get btn_closeToast() {
    return this.page.locator("//button[contains(@class,'p-toast-icon-close')]");
  }

  // ===== Components dùng chung =====
  get navBar() { return new NavBar(this.page); }

  // ===== Locator động theo label (form ngoài popup) =====
  readonly getFieldByLabel = (label: string) =>
    this.page.locator(`(//div[contains(.,'${label}')]/following-sibling::div)[1]//input`);

  // ===== Actions =====
  async open(path: string) {
    await this.page.goto(this.baseUrl + path, { waitUntil: 'domcontentloaded' });
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  async reloadPage() {
    await this.page.reload({ waitUntil: 'domcontentloaded' });
  }

  async clickButton(buttonName: string) {
    await this.page.locator(`[aria-label="${buttonName}"]`).click();
  }

  async pauseTest() {
    await this.page.pause();
  }
}
