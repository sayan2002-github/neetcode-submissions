class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let n = nums.length;
        let temp = nums.sort((x, y)=> x-y);
        let i=0, m=0;
        let arr = [];
        
        while(i<n-2){
            let j=i+1, k=n-1;

            while(j<k){
                if(temp[j]+temp[k] === -temp[i]){
                    arr[m++] = [temp[i], temp[j], temp[k]];
                    while (j < k && temp[j] === temp[j + 1]) j++;
                    while (j < k && temp[k] === temp[k - 1]) k--;
                    j++;
                    k--;
                }else if(temp[j]+temp[k] > -temp[i]){
                    k--;
                }else{
                    j++;
                }
            }

            i++;
        }

        let result = [...new Map(
                            arr.map(a => [a.join(','), a ])
                    ).values()];
        // let m = 0;
        // let arr = [];

        // for(let i=0;i<n-2;i++){
        //     for(let j=i+1;j<n-1;j++){
        //         for(let k=j+1;k<n;k++){
        //             if(nums[i]+nums[j]+nums[k] === 0){
        //                 arr[m++] = [nums[i], nums[j], nums[k]].sort((x,y)=> x-y);
        //             }
        //         }
        //     }
        // }

        // const unique = [...new Map(
        //         arr.map(a => [a.join(','), a])
        // ).values()];

        return result;
    }
}
