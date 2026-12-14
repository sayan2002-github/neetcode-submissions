class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let i = 0, j = heights.length - 1;
        let res = 0, maxArea = 0;

        while(i <= j){
            maxArea = Math.max(maxArea, res);
            res = (j-i) * Math.min(heights[i], heights[j]);

            if(heights[i] <= heights[j]) i++;
            else j--;
        }

        return maxArea;
    }
}
