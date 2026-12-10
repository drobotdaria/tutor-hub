const assert = require("assert");
const { recordPaymentAndTopUp } = require("../src/services/billingService");

const student = { id: 1, name: "Олена", lessonBalance: 1 };
const result = recordPaymentAndTopUp(student, 1200, 4, 2);

assert.strictEqual(result.newBalance, 5);
assert.strictEqual(result.payment.status, "PAID");
assert.strictEqual(result.transaction.deltaLessons, 4);
assert.strictEqual(result.isLowBalance, false);

const lowBalanceStudent = { id: 2, name: "Максим", lessonBalance: 0 };
const lowBalanceResult = recordPaymentAndTopUp(lowBalanceStudent, 600, 2, 2);
assert.strictEqual(lowBalanceResult.isLowBalance, true);

assert.throws(() => {
  recordPaymentAndTopUp(student, -100, 4);
});

assert.throws(() => {
  recordPaymentAndTopUp(null, 600, 2);
});

console.log("All billingService tests passed!");