class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let n = nums.length, prefix = 1, suffix = 1;
        let preProd = [], sufProd = [];
        let output = [];

        for(let i=0;i<n;i++){
            if(i === 0){
                preProd[i] = 1;
                sufProd[n-i-1] = 1;

                continue;
            }
            prefix *= nums[i-1];
            suffix *= nums[n-i]

            preProd[i] = prefix;
            sufProd[n-i-1] = suffix;
        }

        for(let i=0;i<n;i++){
            output[i] = preProd[i]*sufProd[i];
        }

        return output;
    }
}
