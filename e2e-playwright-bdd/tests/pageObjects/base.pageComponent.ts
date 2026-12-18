import { type Page, type Locator } from '@playwright/test';

/**
 * Lớp cha cho các Component dùng chung (Popup, Modal, Form, Chatbot Widget).
 */
export abstract class BasePageComponent {
  constructor(public readonly page: Page, public readonly root?: Locator) {}

  protected locator(selector: string): Locator {
    return this.root ? this.root.locator(selector) : this.page.locator(selector);
  }

  get btn_closeModal() {
    return this.page.locator("button[aria-label='Đóng'], button[aria-label='Thu nhỏ']").first();
  }

  async waitForVisible() {
    if (this.root) await this.root.waitFor({ state: 'visible' });
  }

  async waitForHidden() {
    if (this.root) await this.root.waitFor({ state: 'hidden' });
  }
}
