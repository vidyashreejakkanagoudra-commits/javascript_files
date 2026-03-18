function checkVotingEligibility(age) {
    if (age >= 18) {
        return "Eligible";
    } else {
        return "Not Eligible";
    }
}

// Test calls
console.log(checkVotingEligibility(21)); // "Eligible"
console.log(checkVotingEligibility(18)); // "Eligible"
console.log(checkVotingEligibility(17)); // "Not Eligible"
console.log(checkVotingEligibility(5));  // "Not Eligible"