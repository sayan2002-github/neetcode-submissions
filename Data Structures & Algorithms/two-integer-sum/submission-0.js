class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let len = nums.length;
        let i,j, isFound = false;

        for(i=0;i<len-1;i++){
            for(j=i+1;j<len;j++){
                if(nums[i] + nums[j] === target){
                    isFound = true;
                    break;
                }
            }
            if(isFound) break;
        }

        return (isFound ? [i, j] : [-1, -1]);
    }
}
