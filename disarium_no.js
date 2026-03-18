function checkDisarium(num) {
    // Convert number to string to access digits and positions
    let numStr = num.toString();
    let sum = 0;
    
    // Calculate sum of digits powered with their position
    for (let i = 0; i < numStr.length; i++) {
        let digit = parseInt(numStr[i]);
        let position = i + 1; // Position starts from 1
        sum += Math.pow(digit, position);
    }
    
    // Check if sum equals original number
    return sum === num ? "Disarium" : "Not Disarium";
}

// Test calls
console.log(checkDisarium(89));  // "Disarium" (8¹ + 9² = 8 + 81 = 89)
console.log(checkDisarium(175)); // "Disarium" (1¹ + 7² + 5³ = 1 + 49 + 125 = 175)
console.log(checkDisarium(135)); // "Disarium" (1¹ + 3² + 5³ = 1 + 9 + 125 = 135)
console.log(checkDisarium(100)); // "Not Disarium" (1¹ + 0² + 0³ = 1)
console.log(checkDisarium(518)); // "Not Disarium"