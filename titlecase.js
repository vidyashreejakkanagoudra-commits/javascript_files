function toTitleCase(str) {
    return str.toLowerCase().split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

// Test calls
console.log(toTitleCase("learning with programiz"));
console.log(toTitleCase("hello world"));
console.log(toTitleCase("JAVASCRIPT IS FUN"));