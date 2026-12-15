class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let n = nums.length;
        let mpp = new Map();
        let ans = new Array();

        for(let i=0;i<n;i++){
            let cnt = 1;
            if(mpp.has(nums[i])){
                cnt = mpp.get(nums[i]) + 1;
            }

            mpp.set(nums[i], cnt);
        }

        const sortedMap = new Map(
            [...mpp].sort((a, b) => b[1] - a[1])
        );

        for (const [key, value] of [...sortedMap].slice(0, k)) {
            ans.push(key);
        }

        return ans;
    }
}
