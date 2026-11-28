class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let n = nums.length;
        let mpp = new Map();

        for(let i=0;i<n;i++){
            if(mpp.has(nums[i])){
                return true;
            }

            mpp.set(nums[i], 1);
        }

        return false;
    }
}
