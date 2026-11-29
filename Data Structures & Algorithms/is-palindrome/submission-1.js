class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let n = s.length;
        let i = 0, j = n-1;

        while(i < j){
            let first = (s.charAt(i)).toLowerCase();
            let last = (s.charAt(j)).toLowerCase();

            while(!isAlphaNumeric(first) && i<j){
                first = (s.charAt(++i)).toLowerCase();
            }
            while(!isAlphaNumeric(last) && i<j){
                last = (s.charAt(--j)).toLowerCase();
            }

            i++;
            j--;
            if(first !== last)  return false;
        }

        return true;
    }
}


function isAlphaNumeric(ch){
    return /^[a-z0-9]$/i.test(ch);
}
