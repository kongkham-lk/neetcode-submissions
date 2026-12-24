class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let res = 0;
        let buyP = prices[0];
        for (let r = 0; r < prices.length; r++) {
            if (prices[r] < buyP) {
                buyP = prices[r];
            } else {
                res = Math.max(res, prices[r]-buyP);
            }
        }
        return res;
    }
}
