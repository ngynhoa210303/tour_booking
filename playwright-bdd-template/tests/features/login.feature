Feature: Đăng nhập hệ thống

  Background:
    Given user is on the login page

  @login @smoke
  Scenario: Đăng nhập thành công bằng tài khoản admin
    Given user is logged in as "ADMIN"

  @login
  Scenario Outline: Đăng nhập thất bại - <case>
    When user logs in with username "<username>" and password "<password>"
    Then user should remain on the login page

    Examples:
      | case             | username   | password      |
      | Sai mật khẩu     | admin      | SaiMatKhau123 |
      | Sai tên đăng nhập| khongtontai| 123456        |
