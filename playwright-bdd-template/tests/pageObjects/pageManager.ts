import { Page } from '@playwright/test';
import LoginPage from './pages/login.page';
import HomePage from './pages/1_Home/home.page';
import SamplePage from './pages/2_Sample/sample.page';

/**
 * Điểm truy cập DUY NHẤT tới mọi Page Object (được inject qua fixture `app`).
 * Thêm trang mới: import + thêm 1 getter.
 */
export class PageManager {
  constructor(private page: Page) { }

  get loginPage() { return new LoginPage(this.page); }
  get homePage() { return new HomePage(this.page); }
  get samplePage() { return new SamplePage(this.page); }
}
