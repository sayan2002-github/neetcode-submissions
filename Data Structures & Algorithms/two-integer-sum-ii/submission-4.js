class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let len = numbers.length;
        let i = 0, j = len-1;

        while(i < j){
            if(numbers[i]+numbers[j] === target)    return [i+1, j+1];
            else if(numbers[i]+numbers[j] > target){
                j--;
            }else{
                i++;
            }
        }

        // while(j < len){
        //     if(numbers[i]+numbers[j] === target){
        //         return [i+1, j+1];
        //     }
        //     j++;

        //     if(j>=len){
        //         i++;
        //         j=i+1;
        //     }
        // }
        // let n = numbers.length;

        // let index = tIndex(numbers, 0, n-1, target);

        // let i = index, j = index-1;
        // while(j >= 0){
        //     if(numbers[i]+numbers[j] === target){
        //         return [i, j];
        //     }else{
        //         j--;
        //     }

        //     i--;
        // }

        // for(let i=0;i<n-1;i++){
        //     for(let j=i+1;j<n;j++){
        //         if(numbers[i] + numbers[j] === target){
        //             ans = [i+1, j+1];
        //             break;
        //         }
        //     }
        // }

        // return ans;
    }
}

// function tIndex(numbers, lo, hi, target){
//     let idx = Math.floor((lo+hi)/2);

//     if(lo > hi) return -1;
//     if(numbers[idx] === target) return idx;
//     if(lo === hi)   return lo;

//     if(target > numbers[idx])   return tIndex(numbers, idx+1, hi, target);
//     else return tIndex(numbers, lo, idx-1, target);
// }
