function hoursToMinutes(hours) {
    return hours * 60;
}

// Test calls
console.log(hoursToMinutes(2));  // 120
console.log(hoursToMinutes(1));  // 60
console.log(hoursToMinutes(5));  // 300
console.log(hoursToMinutes(0));  // 0
console.log(hoursToMinutes(0.5)); // 30