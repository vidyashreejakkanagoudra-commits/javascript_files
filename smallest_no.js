function findSmallest(num1, num2) {
    if (num1 <= num2) {
        return num1;
    } else {
        return num2;
    }
}

// Test calls
console.log(findSmallest(8, 3));  // 3
console.log(findSmallest(10, 20)); // 10
console.log(findSmallest(5, 5));   // 5 (equal numbers)
console.log(findSmallest(-2, 5));  // -2