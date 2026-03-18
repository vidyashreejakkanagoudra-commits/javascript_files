function checkPassOrFail(marks) {
    if (marks >= 40) {
        return "Pass";
    } else {
        return "Fail";
    }
}

// Test the function
console.log(checkPassOrFail(45));
console.log(checkPassOrFail(35));
console.log(checkPassOrFail(40));