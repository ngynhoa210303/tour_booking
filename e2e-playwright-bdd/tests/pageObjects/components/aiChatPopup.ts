import { BasePageComponent } from '../base.pageComponent';

export default class AiChatPopup extends BasePageComponent {
  readonly btn_openChat = this.page.locator("button[aria-label='Mở chatbot']");
  readonly btn_minimize = this.page.locator("button[aria-label='Thu nhỏ']");
  readonly txt_message = this.page.locator("textarea").first();
  readonly btn_send = this.page.locator("button[aria-label='Gửi']");
  readonly lbl_header = this.page.getByText('Trợ lý tour', { exact: true });
  readonly btn_resetChat = this.page.getByRole('button', { name: 'Cuộc hội thoại mới' });
  readonly lnk_suggestedTours = this.page.locator("div.fixed.right-4.bottom-4 a[href^='/tours/']");

  async openChat() {
    if (await this.btn_openChat.isVisible().catch(() => false)) {
      await this.btn_openChat.click();
    }
    await this.lbl_header.waitFor({ state: 'visible' });
  }

  async ask(question: string) {
    await this.txt_message.fill(question);
    await this.btn_send.click();
  }
}
