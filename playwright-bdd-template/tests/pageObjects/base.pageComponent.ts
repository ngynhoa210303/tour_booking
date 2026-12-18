import { type Page, type Locator } from '@playwright/test';

/**
 * Lớp cha cho MỌI component (popup, form, filter, navbar...).
 * Locator động theo label giúp viết form nhanh, không cần XPath dài.
 * (Mặc định cho UI PrimeVue: dialog có data-pc-name='dialog')
 */
export abstract class BasePageComponent {
  /**
   * @param page Playwright Page
   * @param root (Optional) Locator gốc bao bọc component -> giới hạn phạm vi tìm kiếm
   */
  constructor(public readonly page: Page, public readonly root?: Locator) { }

  // ===== Nút chung trong popup =====
  get btn_cancel() {
    return this.page.locator("//div[@data-pc-name='dialog']//button[contains(.,'Hủy')]");
  }
  get btn_yes() {
    return this.page.locator("//div[@data-pc-name='dialog']//button[@type='submit']");
  }
  get btn_close() {
    return this.page.locator("//button[@data-pc-section='closebutton']");
  }
  get txt_searchItemInDropdown() {
    return this.page.locator("//input[@data-pc-section='filterinput']");
  }

  // ===== Locator động theo label trong dialog =====
  readonly getFieldByLabel = (label: string) =>
    this.page.locator(
      `(//div[@data-pc-name='dialog']//label[contains(normalize-space(.),'${label}')]/..//input)[1]`
    );
  readonly getSelectByLabel = (label: string) =>
    this.page.locator(
      `(//div[@data-pc-name='dialog']//label[contains(normalize-space(.),'${label}')]/..//div)[1]`
    );
  readonly getErrorMsgByLabel = (label: string) =>
    this.page.locator(
      `(//div[@data-pc-name='dialog']//label[contains(.,'${label}')]/..//small)[1]`
    );

  protected locator(selector: string): Locator {
    return this.root ? this.root.locator(selector) : this.page.locator(selector);
  }

  // ===== Helpers cho Dropdown / MultiSelect =====
  /** Chọn 1 option trong dropdown đang mở (panel gắn vào body) */
  async chooseOption(name: string) {
    await this.page.locator(`//li[@role='option' and (@aria-label='${name}' or normalize-space(.)='${name}')]`).first().click();
  }

  /**
   * Chọn nhiều option trong MultiSelect rồi đóng panel bằng cách click lại trigger.
   * ⚠️ KHÔNG dùng phím Escape: Dialog sẽ bắt Escape và đóng luôn cả popup.
   */
  async chooseMultiOptions(select: Locator, names: string[]) {
    await select.click();
    for (const name of names) {
      await this.chooseOption(name.trim());
    }
    await select.locator('.p-multiselect-trigger').click();
  }

  async waitForVisible() {
    if (this.root) await this.root.waitFor({ state: 'visible' });
  }

  async waitForHidden() {
    if (this.root) await this.root.waitFor({ state: 'hidden' });
  }
}
