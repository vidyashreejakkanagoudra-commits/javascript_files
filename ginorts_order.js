function ginortS(str) {
    // Separate characters into categories
    let lower = [];
    let upper = [];
    let oddDigits = [];
    let evenDigits = [];
    
    // Categorize each character
    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        
        if (char >= 'a' && char <= 'z') {
            lower.push(char);
        } else if (char >= 'A' && char <= 'Z') {
            upper.push(char);
        } else if (char >= '0' && char <= '9') {
            // Check if digit is odd or even
            if (parseInt(char) % 2 === 1) {
                oddDigits.push(char);
            } else {
                evenDigits.push(char);
            }
        }
    }
    
    // Sort each category
    lower.sort();
    upper.sort();
    oddDigits.sort();
    evenDigits.sort();
    
    // Concatenate all categories in order
    return lower.concat(upper, oddDigits, evenDigits).join('');
}

// Test with the example
console.log(ginortS("Helloworld1234")); // "dellloorHW1324"
console.log(ginortS("Python3.8"));       // "hnotyP38"
console.log(ginortS("ABCabc123"));       // "abcABC132"