# 🎭 E2E Playwright BDD – Tour Booking & Trợ lý ảo AI

Bộ kiểm thử tự động đầu cuối (End-to-End) phát triển trên nền **playwright-bdd-template**, sử dụng:
**Playwright + playwright-bdd (Gherkin) + Page Object Model + Excel (`xlsx`) + MySQL (`mysql2`)**.

---

## 1. Cài đặt & chạy nhanh

```powershell
npm install
# (Tùy chọn nếu máy chưa cài sẵn Chrome) npx playwright install chromium
copy .env.example .env        # cập nhật URL (localhost hoặc tourdulich.io.vn), tài khoản, MySQL

npm test                       # sinh spec bằng bddgen + chạy toàn bộ 15 kịch bản trên Chrome
npm run test:tag -- "@smoke"   # chạy theo tag (@auth, @tours, @booking, @ai, @admin, @reviews)
npm run test:headed            # chạy mở cửa sổ trình duyệt trực quan
npm run report                 # mở báo cáo HTML kết quả kiểm thử
npm run typecheck              # kiểm tra lỗi TypeScript (tsc --noEmit)
```

> Lưu ý: Trước khi chạy trên môi trường cục bộ, hãy đảm bảo 3 tiến trình đã sẵn sàng (`API :4000`, `User Web :3000`, `Admin Web :3001`), hoặc sửa `BASE_URL`, `ADMIN_URL`, `API_URL` trong `.env` sang môi trường cần kiểm thử.

---

## 2. Cấu trúc thư mục

```text
e2e-playwright-bdd/
├── .env.example                           # Mẫu biến môi trường (copy thành .env)
├── playwright.config.ts                   # Cấu hình Playwright + playwright-bdd + Chrome channel
├── tsconfig.json                          # Cấu hình TypeScript
├── package.json                           # Thư viện & npm scripts
└── tests/
    ├── features/                          # 6 bộ kịch bản Gherkin (15 scenarios)
    │   ├── 1_Auth/login.feature
    │   ├── 2_Tours/tours-explore.feature
    │   ├── 3_Booking/booking-validation.feature
    │   ├── 4_AiAssistant/ai-chatbot.feature
    │   ├── 5_AdminTours/admin-tours.feature
    │   └── 6_AdminReviews/admin-reviews.feature
    ├── steps/                             # Step definitions ánh xạ Gherkin -> Page Objects
    ├── pageObjects/                       # BasePage, PageManager, components & pages (User/Admin)
    ├── fixtures/fixtures.ts               # Inject đối tượng `app` (PageManager) vào mỗi step
    ├── support/                           # excelHelper, compareHelper, data/tours_test_data.xlsx
    ├── db/                                # connection.ts & tourBooking.query.ts (MySQL2 pool)
    └── common/commons.ts                  # Hàm tiện ích requireEnv, waitForLocator
```

---

## 3. Kết quả kiểm thử đã xác minh

- **15/15 kịch bản Gherkin ĐẠT 100%** trên trình duyệt Google Chrome.
- **Đối soát dữ liệu Excel (`admin-tours.feature`)**: Khớp **40/40 tour (100.0%)** giữa bảng Admin Web và tệp chuẩn [tours_test_data.xlsx](tests/support/data/tours_test_data.xlsx), xác nhận không còn nút xóa cứng (`Xóa cứng`) hay nút xóa tour nguy hiểm.
- **Kiểm duyệt đánh giá (`admin-reviews.feature`)**: Kiểm chứng mở popup xem chi tiết bình luận bằng nút icon, thao tác Ẩn/Hiện đồng bộ trực tiếp với cột `Review.isVisible` trong MySQL và số lượng đánh giá hiển thị phía Cổng khách hàng.
