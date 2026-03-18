function coinChange(coins, amount) {
    // Create a DP array filled with Infinity
    let dp = new Array(amount + 1).fill(Infinity);
    
    // Base case: 0 coins needed to make amount 0
    dp[0] = 0;
    
    // Calculate minimum coins for each amount from 1 to target
    for (let i = 1; i <= amount; i++) {
        for (let j = 0; j < coins.length; j++) {
            if (coins[j] <= i) {
                dp[i] = Math.min(dp[i], dp[i - coins[j]] + 1);
            }
        }
    }
    
    // Return result or -1 if not possible
    return dp[amount] !== Infinity ? dp[amount] : -1;
}

// Test cases
console.log(coinChange([3, 2, 1], 6)); // 2 (3 + 3)
console.log(coinChange([5, 7], 1));     // -1 (not possible)
console.log(coinChange([1, 2, 5], 11)); // 3 (5 + 5 + 1)
console.log(coinChange([2], 3));        // -1 (not possible)
console.log(coinChange([1, 3, 4], 6));  // 2 (3 + 3)