class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let smap = new Map();
        let tmap = new Map();
        let slen = s.length, tlen = t.length;
        let val;

        if(slen !== tlen)   return false;

        for(let i=0;i<slen;i++){
            let schar = s.charAt(i);
            val = 1;

            if(smap.has(schar)){
                val = smap.get(schar) + 1;
            }

            smap.set(schar, val);
        }

        for(let j=0;j<tlen;j++){
            let tchar = t.charAt(j);
            val = 1;

            if(tmap.has(tchar)){
                val = tmap.get(tchar) + 1;
            }

            tmap.set(tchar, val);
        }

        for (let [key, ele] of smap) {
            if (!tmap.has(key)) {
                return false;
            }

            if (tmap.get(key) !== ele) {
                return false;
            }
        }

        return true;
    }
}
