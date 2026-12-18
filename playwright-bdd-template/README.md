# 🎭 Playwright BDD Template

Template automation E2E dựng theo cấu trúc dự án **e2e-bnv**:
**Playwright + playwright-bdd (Gherkin) + Page Object Model + dữ liệu Excel + PostgreSQL**.

---

## 1. Cài đặt & chạy nhanh

```powershell
npm install
npx playwright install chromium
copy .env.example .env        # rồi điền BASE_URL, tài khoản, DB

npm test                       # bddgen + chạy toàn bộ trên chromium
npm run test:tag -- "@smoke"   # chạy theo tag
npm run test:headed            # chạy có mở trình duyệt
npm run report                 # mở báo cáo HTML
npm run typecheck              # kiểm tra lỗi TypeScript
```

> [!IMPORTANT]
> Mỗi lần sửa file `.feature` hoặc step phải chạy `npx bddgen` để sinh lại spec (script `npm test` đã tự làm).

---

## 2. Cấu trúc thư mục – mục nào làm gì

```text
playwright-bdd-template/
├── .github/workflows/playwright.yml   # CI: chạy test trên GitHub Actions
├── .env.example                       # Mẫu biến môi trường (copy thành .env)
├── playwright.config.ts               # Cấu hình Playwright + playwright-bdd
├── tsconfig.json                      # Cấu hình TypeScript
├── package.json                       # Thư viện + script chạy test
└── tests/
    ├── features/        # (1) Kịch bản Gherkin  – "TEST CÁI GÌ"
    ├── steps/           # (2) Step definitions  – "NỐI câu Gherkin với code"
    ├── pageObjects/     # (3) Page Object Model – "THAO TÁC UI NHƯ THẾ NÀO"
    │   ├── base.page.ts
    │   ├── base.pageComponent.ts
    │   ├── pageManager.ts
    │   ├── pages/
    │   └── components/
    ├── fixtures/        # (4) Inject `app` (PageManager) vào mọi step
    ├── support/         # (5) Helper: Excel, đối soát, sinh dữ liệu + thư mục data/
    ├── db/              # (6) Kết nối & query PostgreSQL
    └── common/          # (7) Hàm tiện ích dùng chung
```

| # | Thư mục / File | Vai trò | Khi nào sửa |
|---|---|---|---|
| 1 | `tests/features/**/*.feature` | Kịch bản test viết bằng Gherkin (Given/When/Then), gắn tag `@smoke`, `@serial`... | Thêm/sửa test case |
| 2 | `tests/steps/**/*.steps.ts` | Định nghĩa từng câu step, gọi Page Object. `common.steps.ts` chứa step dùng chung | Có câu step mới |
| 3a | `pageObjects/base.page.ts` | Lớp cha mọi trang: `baseUrl`, `open()`, `toast_message`, `navBar`, `clickButton()` | Thêm tiện ích dùng cho MỌI trang |
| 3b | `pageObjects/base.pageComponent.ts` | Lớp cha mọi popup/form: `getFieldByLabel`, `getSelectByLabel`, `getErrorMsgByLabel`, `chooseOption`, `chooseMultiOptions`, `btn_yes/btn_cancel` | Thêm tiện ích dùng cho MỌI popup |
| 3c | `pageObjects/pageManager.ts` | Nơi đăng ký mọi Page → truy cập qua `app.xxxPage` | Mỗi khi thêm trang mới |
| 3d | `pageObjects/pages/<N_Module>/*.page.ts` | 1 file = 1 màn hình: URL, locator bảng, hàm nghiệp vụ (`create`, `edit`, `getAllRows`) | Làm màn hình mới |
| 3e | `pageObjects/components/<module>Components/` | `xxxFormComponent.ts` = **locator** các trường popup; `addXxxPopup.ts` = **hành động** điền form | Popup có trường mới |
| 4 | `tests/fixtures/fixtures.ts` | Tạo fixture `app` và export `Given/When/Then/Before/After` | Hiếm khi (thêm fixture mới) |
| 5a | `support/excelHelper.ts` | `readExcel(file, columnMap, options)` đọc Excel, hỗ trợ alias tên cột VN/EN, nhiều sheet; `writeExcel()` | Hầu như không – chỉ khai báo `columnMap` ở step |
| 5b | `support/compareHelper.ts` | `compareByKey()` chia 4 nhóm **Khớp / Lệch / Thiếu / Thừa**; `printCompareReport()` in log | Không cần sửa |
| 5c | `support/dataFactory.ts` | Sinh mã/tên unique (`genCode`, `genName`) | Thêm kiểu dữ liệu ngẫu nhiên |
| 5d | `support/data/*.xlsx` | File dữ liệu đầu vào chuẩn (VD `sample_data.xlsx`) | Cập nhật dữ liệu |
| 6 | `db/connection.ts`, `db/queries/*.query.ts` | Pool PostgreSQL + query theo module (kiểm tra tồn tại, setup dữ liệu) | Cần kiểm tra DB |
| 7 | `common/commons.ts` | `waitForLocator()` (chờ locator nào hiện trước), `requireEnv()` | Thêm tiện ích chung |
| – | `.features-gen/` (tự sinh) | Spec do `bddgen` tạo ra – **không sửa tay**, đã ignore | – |

---

## 3. Luồng chạy

```mermaid
flowchart LR
    F["*.feature"] -->|npx bddgen| G[".features-gen/*.spec.js"]
    S["steps/*.steps.ts"] --> G
    G -->|playwright test| FX["fixtures: app = PageManager"]
    FX --> P["pages/*.page.ts"]
    P --> C["components: Form + Popup"]
    S -.-> X["support: Excel / Compare"]
    S -.-> D["db: PostgreSQL"]
```

---

## 4. Quy ước đặt tên

| Loại | Quy ước | Ví dụ |
|---|---|---|
| Thư mục module | `<số>_<Tên>` theo thứ tự menu | `6_Configuration` |
| Page | `kebab-case.page.ts`, `export default class XxxPage extends BasePage` | `position.page.ts` |
| Component | `xxxFormComponent.ts` (locator) + `addXxxPopup.ts` (action) | `unitFormComponent.ts` |
| Steps | `<hành động>-<module>.steps.ts` trong `<module>-steps/` | `add-position.steps.ts` |
| Feature | `<hành động>-<module>.feature` trong `<module>-features/` | `create-unit.feature` |
| Locator prefix | `txt_` input · `cbb_` dropdown · `rad_` radio · `chk_` checkbox · `btn_` nút · `tbl_` bảng · `lbl_` text · `error_msg_` lỗi | `txt_unitCode` |
| Tag | `@<module>` + `@smoke` / `@validation` / `@excel` / `@compareData` / `@syncMissing` / `@updateMismatched` / `@serial` / `@parallel` | |

---

## 5. Thêm 1 màn hình mới (checklist)

1. **Page** – copy `pages/2_Sample/sample.page.ts` → `pages/<N_Module>/<module>.page.ts`, sửa URL trong `open()`, locator, index cột trong `getAllRows()`.
2. **Component** – copy `components/sampleComponents/` → `<module>Components/`, khai báo trường trong `FormComponent`, viết `fillForm()` trong Popup.
3. **Đăng ký** – thêm getter vào `pageManager.ts`: `get xxxPage() { return new XxxPage(this.page); }`.
4. **Feature** – tạo `tests/features/<N_Module>/<module>-features/create-<module>.feature`.
5. **Steps** – tạo `tests/steps/<module>-steps/create-<module>.steps.ts`, import `Given/When/Then` **từ `fixtures/fixtures`**.
6. **Data** (nếu dùng Excel) – đặt file vào `tests/support/data/`, khai báo `columnMap` alias tên cột.
7. Chạy `npx bddgen` → `npx playwright test --grep "@<module>"`.

---

## 6. Mẫu nghiệp vụ Excel có sẵn (trong `create-sample.steps.ts`)

| Tag | Step | Chức năng |
|---|---|---|
| `@excel` | `user creates samples from excel file "..."` | Tạo toàn bộ bản ghi trong Excel |
| `@compareData` | `user compares samples on page with excel file "..."` | Quét mọi trang bảng Web, so với Excel, log Khớp/Lệch/Thiếu/Thừa |
| `@syncMissing` | `user creates only missing samples from excel file "..."` | Chỉ thêm bản ghi Excel có mà Web chưa có |
| `@updateMismatched` | `user updates mismatched samples to match excel file "..."` | Sửa bản ghi lệch thuộc tính cho giống Excel |

---

## 7. Lưu ý kinh nghiệm (rút ra từ e2e-bnv – UI PrimeVue)

> [!WARNING]
> **Không dùng `keyboard.press('Escape')` để đóng dropdown/multiselect trong popup** – Dialog bắt Escape và đóng luôn popup → không tìm thấy nút submit. Hãy click lại `.p-multiselect-trigger` (đã có sẵn trong `chooseMultiOptions()`).

- Panel dropdown của PrimeVue gắn vào `body` → tìm option bằng `//li[@role='option']`, không tìm trong dialog.
- Phân biệt `data-pc-name='dropdown'` (chọn 1) và `data-pc-name='multiselect'` (chọn nhiều).
- Popup Sửa có thể load trường multiselect rỗng → luôn chọn lại giá trị trước khi submit.
- Locator theo `label` (`getFieldByLabel`) ổn định hơn XPath tuyệt đối; tránh locator trả về nhiều phần tử (strict mode).
- Biến lưu giữa các step (`let createdData`) chỉ dùng trong 1 scenario; scenario phụ thuộc dữ liệu nhau → gắn `@serial`.
- Hạn chế `waitForTimeout`; ưu tiên `expect(...).toBeVisible()` / `waitFor()`.

---

## 8. Biến môi trường (`.env`)

| Biến | Ý nghĩa |
|---|---|
| `BASE_URL` | URL môi trường test |
| `USERNAME_<ROLE>` / `PASSWORD_<ROLE>` | Tài khoản theo role, dùng với step `Given user is logged in as "<ROLE>"` |
| `APP_DB` | CSDL chọn ở màn login (để trống nếu không có) |
| `DB_HOST` `DB_PORT` `DB_USER` `DB_PASSWORD` `DB_NAME` | Kết nối PostgreSQL |

Trên CI: khai báo các biến này trong **GitHub → Settings → Secrets**.
