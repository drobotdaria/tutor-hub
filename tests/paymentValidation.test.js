const { validatePaymentInput } = require("../src/utils/paymentValidation");

describe("validatePaymentInput", () => {
  test("should_return_true_when_amount_and_lessons_count_are_valid", () => {
    // Arrange
    const amount = 1200;
    const lessonsCount = 4;

    // Act
    const result = validatePaymentInput(amount, lessonsCount);

    // Assert
    expect(result).toBe(true);
  });

  test("should_throw_error_when_amount_is_zero_or_negative", () => {
    // Arrange
    const invalidAmount = 0;
    const lessonsCount = 2;

    // Act & Assert
    expect(() => validatePaymentInput(invalidAmount, lessonsCount)).toThrow(
      "Payment amount must be a positive number"
    );
  });

  test("should_throw_error_when_amount_is_not_a_finite_number", () => {
    // Arrange
    const invalidAmount = NaN;
    const lessonsCount = 2;

    // Act & Assert
    expect(() => validatePaymentInput(invalidAmount, lessonsCount)).toThrow(
      "Payment amount must be a positive number"
    );
  });

  test("should_throw_error_when_lessons_count_is_not_a_positive_integer", () => {
    // Arrange
    const amount = 600;
    const invalidLessonsCount = 1.5;

    // Act & Assert
    expect(() => validatePaymentInput(amount, invalidLessonsCount)).toThrow(
      "Lessons count must be a positive integer"
    );
  });
});