const { recordPaymentAndTopUp } = require("../src/services/billingService");
const { PAYMENT_STATUS, TRANSACTION_REASON } = require("../src/models/paymentTypes");

describe("recordPaymentAndTopUp", () => {
  test("should_top_up_balance_and_create_records_when_input_is_valid", () => {
    // Arrange
    const student = { id: 1, name: "Олена", lessonBalance: 1 };
    const amount = 1200;
    const lessonsCount = 4;
    const lowBalanceThreshold = 2;

    // Act
    const result = recordPaymentAndTopUp(student, amount, lessonsCount, lowBalanceThreshold);

    // Assert
    expect(result.newBalance).toBe(5);
    expect(student.lessonBalance).toBe(5);
    expect(result.payment.status).toBe(PAYMENT_STATUS.PAID);
    expect(result.transaction.deltaLessons).toBe(4);
    expect(result.transaction.reason).toBe(TRANSACTION_REASON.PAYMENT_TOP_UP);
    expect(result.isLowBalance).toBe(false);
  });

  test("should_set_is_low_balance_true_when_balance_is_at_or_below_threshold", () => {
    // Arrange
    const lowBalanceStudent = { id: 2, name: "Максим", lessonBalance: 0 };

    // Act
    const result = recordPaymentAndTopUp(lowBalanceStudent, 600, 2, 2);

    // Assert
    expect(result.newBalance).toBe(2);
    expect(result.isLowBalance).toBe(true);
  });

  test("should_throw_error_when_payment_amount_is_negative", () => {
    // Arrange
    const student = { id: 1, name: "Олена", lessonBalance: 1 };

    // Act & Assert
    expect(() => recordPaymentAndTopUp(student, -100, 4)).toThrow(
      "Payment amount must be a positive number"
    );
  });

  test("should_throw_error_when_student_is_null", () => {
    // Arrange
    const invalidStudent = null;

    // Act & Assert
    expect(() => recordPaymentAndTopUp(invalidStudent, 600, 2)).toThrow(
      "Valid student object is required"
    );
  });
});