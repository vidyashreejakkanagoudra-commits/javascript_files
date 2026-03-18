function addFirstAndLast(arr) {
    return arr[0] + arr[arr.length - 1];
}

// Test calls
console.log(addFirstAndLast([10, 20, 30]));     // 40
console.log(addFirstAndLast([1, 2, 3, 4, 5]));  // 6
console.log(addFirstAndLast([100, 200]));       // 300
console.log(addFirstAndLast([5]));               // 10 (5 + 5)