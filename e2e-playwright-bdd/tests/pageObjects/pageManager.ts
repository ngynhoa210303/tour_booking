import { Page } from '@playwright/test';
import LoginPage from './pages/login.page';
import HomePage from './pages/1_Home/home.page';
import ToursPage from './pages/2_Tours/tours.page';
import TourDetailPage from './pages/2_Tours/tourDetail.page';
import BookingPage from './pages/3_Booking/booking.page';
import AdminToursPage from './pages/4_Admin/adminTours.page';
import AdminReviewsPage from './pages/4_Admin/adminReviews.page';
import AiChatPopup from './components/aiChatPopup';

/**
 * Điểm truy cập DUY NHẤT tới mọi Page Object (tiêm qua fixture `app`).
 * Thiết kế theo chuẩn playwright-bdd-template cho hệ thống Tour Booking.
 */
export class PageManager {
  constructor(private page: Page) {}

  get loginPage() { return new LoginPage(this.page); }
  get homePage() { return new HomePage(this.page); }
  get toursPage() { return new ToursPage(this.page); }
  get tourDetailPage() { return new TourDetailPage(this.page); }
  get bookingPage() { return new BookingPage(this.page); }
  get adminToursPage() { return new AdminToursPage(this.page); }
  get adminReviewsPage() { return new AdminReviewsPage(this.page); }
  get aiChat() { return new AiChatPopup(this.page); }
}
