function isGreaterThanFive(num) {
    if (num > 5) {
        return "Yes";
    } else {
        return "No";
    }
}

// Test calls
console.log(isGreaterThanFive(7)); // "Yes"
console.log(isGreaterThanFive(5)); // "No" (equal to 5, not greater)
console.log(isGreaterThanFive(3)); // "No"
console.log(isGreaterThanFive(10)); // "Yes"