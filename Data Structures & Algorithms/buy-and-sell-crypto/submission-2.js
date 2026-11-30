class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let n = prices.length;
        if(n <= 1)  return 0;

        let maxProfit = 0;
        let buy = [], profit = [];
        buy[0] = prices[0], profit[0] = 0;

        for(let i=1;i<n;i++){
            buy[i] = (prices[i] < buy[i-1]) ? prices[i] : buy[i-1];
            profit[i] = prices[i] - buy[i];

            maxProfit = Math.max(profit[i], maxProfit);
        }

        // console.log(buy);
        // console.log(sell);

        return maxProfit;
    }
}
