Feature: Danh mục mẫu - Thêm mới / Đối soát / Đồng bộ với Excel

  Background:
    Given user is logged in as "ADMIN"
    And user is on the sample page

  # ---------- Dữ liệu inline (DataTable) ----------
  @sample @smoke
  Scenario: Thêm mới bản ghi với dữ liệu hợp lệ
    When user creates sample with data:
      | code        | name            | status    |
      | SAMPLE_0001 | Bản ghi mẫu 01  | Hoạt động |
    Then the created sample should be displayed in the table

  # ---------- Dữ liệu ngẫu nhiên ----------
  @sample
  Scenario: Thêm mới bản ghi với dữ liệu sinh ngẫu nhiên
    When user creates a random sample
    Then the system shows toast message "thành công"
    And the created sample should be displayed in the table

  # ---------- Validate ----------
  @sample @validation
  Scenario: Bỏ trống trường bắt buộc
    When user clicks the "Thêm mới" button
    And user clicks the "Đồng ý" button
    Then the field "Mã" should show error "Trường không được để trống!"

  # ---------- Dữ liệu Excel ----------
  @sample @excel @serial
  Scenario: Tạo toàn bộ bản ghi từ file Excel
    When user creates samples from excel file "tests/support/data/sample_data.xlsx"

  @sample @compareData
  Scenario: So sánh dữ liệu trên Web với file Excel
    When user compares samples on page with excel file "tests/support/data/sample_data.xlsx"

  @sample @syncMissing @serial
  Scenario: Chỉ thêm mới những bản ghi còn thiếu so với Excel
    When user creates only missing samples from excel file "tests/support/data/sample_data.xlsx"

  @sample @updateMismatched @serial
  Scenario: Sửa những bản ghi lệch thuộc tính cho giống Excel
    When user updates mismatched samples to match excel file "tests/support/data/sample_data.xlsx"
