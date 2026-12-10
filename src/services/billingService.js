const { PAYMENT_STATUS, TRANSACTION_REASON } = require("../models/paymentTypes");
const { validatePaymentInput } = require("../utils/paymentValidation");

const DEFAULT_LOW_BALANCE_THRESHOLD = 2;

function createPaymentRecord(studentId, amount, lessonsCount, timestamp) {
  return {
    studentId,
    amount,
    lessonsCount,
    status: PAYMENT_STATUS.PAID,
    paidAt: timestamp,
  };
}

function createTopUpTransaction(studentId, lessonsCount, timestamp) {
  return {
    studentId,
    deltaLessons: lessonsCount,
    reason: TRANSACTION_REASON.PAYMENT_TOP_UP,
    createdAt: timestamp,
  };
}

function recordPaymentAndTopUp(
  student,
  amount,
  lessonsCount,
  lowBalanceThreshold = DEFAULT_LOW_BALANCE_THRESHOLD
) {
  if (!student || typeof student !== "object") {
    throw new Error("Valid student object is required");
  }

  validatePaymentInput(amount, lessonsCount);

  const previousBalance = student.lessonBalance || 0;
  const updatedBalance = previousBalance + lessonsCount;
  const timestamp = new Date().toISOString();

  const payment = createPaymentRecord(student.id, amount, lessonsCount, timestamp);
  const transaction = createTopUpTransaction(student.id, lessonsCount, timestamp);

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