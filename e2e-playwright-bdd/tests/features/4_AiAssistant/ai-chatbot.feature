Feature: Trợ lý ảo AI tư vấn tour và giải đáp câu hỏi thường gặp

  @ai @smoke
  Scenario: Hỏi đáp quy định thanh toán VNPay qua Trợ lý ảo AI
    Given user opens the homepage
    When user opens the AI assistant widget and asks "Thanh toán qua VNPay được không?"
    Then AI assistant should reply mentioning "VNPay"

  @ai
  Scenario: Nhờ Trợ lý ảo AI gợi ý tour theo địa danh và nhận thẻ tour gợi ý
    Given user opens the homepage
    When user opens the AI assistant widget and asks "Gợi ý cho mình tour đi Hạ Long 2 ngày"
    Then AI assistant should return at least 1 tour suggestion card
