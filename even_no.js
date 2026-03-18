function sumEvenNumbers(n) {
    let sum = 0;
    for (let i = 2; i <= n; i += 2) {
        sum += i;
    }
    return sum;
}

// Test calls
console.log(sumEvenNumbers(10)); // 30
console.log(sumEvenNumbers(5));  // 6 (2 + 4)
console.log(sumEvenNumbers(1));  // 0 (no even numbers)