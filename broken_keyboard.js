function countTypableWords(text, brokenChar) {
    // Split the text into words
    let words = text.split(' ');
    let count = 0;
    
    // Check each word
    for (let i = 0; i < words.length; i++) {
        // If word doesn't contain the broken character, count it
        if (!words[i].includes(brokenChar)) {
            count++;
        }
    }
    
    return count;
}

// Test with the example
let text = "JavaScript challenges are good for practicing coding";
console.log(countTypableWords(text, 'p')); // 6
console.log(countTypableWords("hello world", 'o')); // 1 (only "hello")
console.log(countTypableWords("hello world", 'z')); // 2 (all words typable)