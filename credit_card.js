function hideCreditCard(cardNumber) {
    return "*".repeat(12) + cardNumber.slice(-4);
}

// Test calls
console.log(hideCreditCard("1234567890123456")); // "************3456"
console.log(hideCreditCard("9876543210987654")); // "************7654"
console.log(hideCreditCard("1111222233334444")); // "************4444"