function moveZerosToEnd(arr) {
    // Create a new array with non-zero elements first, then zeros
    let nonZeros = arr.filter(num => num !== 0);
    let zeros = arr.filter(num => num === 0);
    
    // Combine non-zeros and zeros
    return [...nonZeros, ...zeros];
}

// Test with the example
console.log(moveZerosToEnd([10, 0, 5, 20, 0, 12, 0])); // [10, 5, 20, 12, 0, 0, 0]
console.log(moveZerosToEnd([0, 1, 0, 3, 12]));         // [1, 3, 12, 0, 0]
console.log(moveZerosToEnd([0, 0, 1, 2, 3]));           // [1, 2, 3, 0, 0]