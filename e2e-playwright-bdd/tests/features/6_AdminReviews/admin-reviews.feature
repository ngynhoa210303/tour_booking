Feature: Kiểm duyệt đánh giá khách hàng bên Admin - Xem chi tiết và Ẩn/Hiện

  Background:
    Given user is logged in as "ADMIN" on Admin portal
    And admin navigates to the reviews management page

  @admin @reviews @smoke
  Scenario: Mở popup xem chi tiết bình luận bằng nút icon
    When admin clicks the view detail comment icon on the first review row
    Then review detail modal should display full comment content
    When admin closes the review detail modal
    Then review detail modal should be hidden

  @admin @reviews @serial
  Scenario: Ẩn một đánh giá trên Admin khiến khách hàng không thấy rồi hiển thị lại
    When admin hides the first review and remembers its tour
    Then the hidden review should show status "Đã ẩn" in Admin table
    And hidden review count for that tour decreases on user portal
    When admin restores visibility for that review
    Then the restored review should show status "Đang hiển thị" in Admin table
