Feature: Khám phá, tìm kiếm, lọc tour và lịch khởi hành nhiều tháng

  @tours @smoke @parallel
  Scenario: Trang chủ hiển thị khối Tour nổi bật và đủ 4 miền Điểm đến yêu thích
    Given user opens the homepage
    Then homepage should display featured tours section
    And homepage should display all 4 favorite destination region tabs

  @tours @smoke @parallel
  Scenario: Tìm kiếm và lọc tour theo từ khóa và thời lượng
    Given user is on the tours explore page
    When user filters tours with keyword "Hạ Long" and duration "2_3"
    Then filtered tour results should include "Hạ Long"

  @tours @parallel
  Scenario: Xem trang chi tiết tour với lịch khởi hành 12/2026 đến 04/2027 và đánh giá thật
    Given user opens the first active tour detail page
    When user opens the tour schedule calendar
    Then tour detail calendar should have departure months from 12/2026 to 4/2027
    And tour detail page should display real customer reviews
