class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        // // Implement with object - Much slower
        // let memo = {};
        // for (let c of s) {
        //     memo[c] = (memo[c] || 0) + 1;
        // }
        // console.log(memo);
        // for (let c of t) {
        //     memo[c] = (memo[c] || 0) - 1;
        // }
        // console.log(memo);
        // for (let v of Object.values(memo)) {
        //     if (v != 0) {
        //         return false;
        //     }
        // }
        // return true;

        // implement with map or dict - much faster
        let memo = new Map();
        for (let c of s) {
            memo.set(c, (memo.get(c) || 0) + 1);
        }
        console.log(memo);
        for (let c of t) {
            memo.set(c, (memo.get(c) || 0) - 1);
        }
        console.log(memo);
        for (let v of memo.values()) {
            if (v != 0) {
                return false;
            }
        }
        return true;
    }
}
