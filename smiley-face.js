function replaceSmiley(str) {
    return str.split(":)").join(":(");
}

// Test calls
console.log(replaceSmiley(":) :) :) All smiles here :)"));
console.log(replaceSmiley("Hello :) how are you :)"));
console.log(replaceSmiley("No smileys here"));