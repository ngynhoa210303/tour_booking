Feature: Đặt tour trực tuyến, kiểm tra ràng buộc nhập liệu và mã giảm giá

  @booking @validation
  Scenario: Báo lỗi kiểm tra đầu vào khi bỏ trống thông tin liên lạc đặt tour
    Given user opens the booking page for the first active tour schedule
    When user clicks continue on booking step 1 without contact info
    Then booking page should show contact validation error

  @booking
  Scenario: Áp dụng mã giảm giá GIAM10 và điền thông tin liên lạc bước 1 thành công
    Given user opens the booking page for the first active tour schedule
    When user fills valid contact details on booking step 1
    And user applies promo code "GIAM10" on booking summary
    Then promo discount row should be visible on booking summary
