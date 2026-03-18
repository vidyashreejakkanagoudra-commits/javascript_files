function roundoff(num, ndigits) {
    return num.toFixed(ndigits);
}

// Add test calls to see output
console.log(roundoff(8.08741565, 0));
console.log(roundoff(8.08741565, 3));
console.log(roundoff(0.778899, 2));