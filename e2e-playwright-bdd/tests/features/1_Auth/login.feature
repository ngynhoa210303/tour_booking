Feature: Xác thực người dùng và quản trị viên

  @auth @smoke
  Scenario: Khách hàng đăng nhập thành công bằng tài khoản hợp lệ
    Given user is on the user login page
    When user logs in as "USER"
    Then user should be redirected away from login page

  @auth @smoke
  Scenario: Quản trị viên đăng nhập thành công vào cổng Admin
    Given user is logged in as "ADMIN" on Admin portal
    Then admin dashboard should be visible

  @auth @validation
  Scenario Outline: Đăng nhập thất bại với thông tin không hợp lệ - <case>
    Given user is on the user login page
    When user submits login email "<email>" and password "<password>"
    Then user should remain on the login page with error

    Examples:
      | case                 | email                            | password      |
      | Sai mật khẩu         | minhanh.nguyen@demo.tourdulich.io.vn | SaiMatKhau123 |
      | Email chưa tồn tại   | khongtontai@demo.tourdulich.io.vn    | 12345678      |
