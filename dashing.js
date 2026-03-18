function addDashes(num) {
    return num.toString().split('').join('-');
}

// Test calls
console.log(addDashes(25468));  // "2-5-4-6-8"
console.log(addDashes(12345));   // "1-2-3-4-5"
console.log(addDashes(9876));    // "9-8-7-6"