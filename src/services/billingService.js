const { PAYMENT_STATUS, TRANSACTION_REASON } = require("../models/paymentTypes");
const { validatePaymentInput } = require("../utils/paymentValidation");

function recordPaymentAndTopUp(student, amount, lessonsCount, lowBalanceThreshold = 2) {
  validatePaymentInput(amount, lessonsCount);

  const previousBalance = student.lessonBalance || 0;
  const updatedBalance = previousBalance + lessonsCount;

  const payment = {
    studentId: student.id,
    amount,
    lessonsCount,
    status: PAYMENT_STATUS.PAID,
    paidAt: new Date().toISOString(),
  };

  const transaction = {
    studentId: student.id,
    deltaLessons: lessonsCount,
    reason: TRANSACTION_REASON.PAYMENT_TOP_UP,
    createdAt: new Date().toISOString(),
  };

  student.lessonBalance = updatedBalance;

  return {
    payment,
    transaction,
    newBalance: updatedBalance,
    isLowBalance: updatedBalance <= lowBalanceThreshold,
  };
}

module.exports = {
  recordPaymentAndTopUp,
};