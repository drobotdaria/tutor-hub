function validatePaymentInput(amount, lessonsCount) {
    if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
      throw new Error("Payment amount must be a positive number");
    }
  
    if (!Number.isInteger(lessonsCount) || lessonsCount <= 0) {
      throw new Error("Lessons count must be a positive integer");
    }
  
    return true;
  }
  
  module.exports = {
    validatePaymentInput,
  };