class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let n = nums.length;
        if(n === 0) return 0;
        let maxi = 1, maxLength = -1;

        nums.sort((a, b)=> a - b);
        let ele = nums[0];
        // 2, 3, 4, 4, 5, 10, 20
        for(let i=1;i<n;i++){
            if(nums[i] === ele) continue;
            if(nums[i] === ele+1){
                maxi++;
            }else{
                maxLength = Math.max(maxi, maxLength);
                maxi = 1;
            }
            ele = nums[i];
        }

        // console.log(maxi, maxLength);
        return Math.max(maxi, maxLength);
    }
}
