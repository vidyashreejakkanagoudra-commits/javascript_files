function findLargest(num1, num2) {
    if (num1 >= num2) {
        return num1;
    } else {
        return num2;
    }
}

// Test calls
console.log(findLargest(12, 8));  // 12
console.log(findLargest(5, 10));  // 10
console.log(findLargest(7, 7));   // 7 (equal numbers)