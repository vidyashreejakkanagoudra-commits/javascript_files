function checkPronic(num) {
    for (let i = 0; i <= Math.sqrt(num); i++) {
        if (i * (i + 1) === num) {
            return "Pronic";
        }
    }
    return "Not Pronic";
}

// Test calls
console.log(checkPronic(42)); // "Pronic" (6 × 7)
console.log(checkPronic(12)); // "Pronic" (3 × 4)
console.log(checkPronic(20)); // "Pronic" (4 × 5)
console.log(checkPronic(7));  // "Not Pronic"
console.log(checkPronic(56)); // "Pronic" (7 × 8)
console.log(checkPronic(30)); // "Pronic" (5 × 6)
console.log(checkPronic(25)); // "Not Pronic"