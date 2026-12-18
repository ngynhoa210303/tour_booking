Feature: Quản lý tour bên Admin - Kiểm tra nút xóa và đối soát dữ liệu Excel

  Background:
    Given user is logged in as "ADMIN" on Admin portal
    And admin navigates to the tours management page

  @admin @smoke
  Scenario: Kiểm tra bảng tour không hiển thị nút Xóa cứng hay Xóa tour
    Then admin tours table should display tours without hard delete or trash delete buttons

  @admin @excel @compareData @serial
  Scenario: Đối soát danh sách tour trên Web Admin với file Excel chuẩn
    When admin compares tour names on page with excel file "tests/support/data/tours_test_data.xlsx"
    Then all expected tours from excel should exist on Admin web table
