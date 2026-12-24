class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let memo = '';
        let res = '';
        for (let c of s) {
            while (memo.includes(c)) {
                memo = memo.slice(1, memo.length);
            }
            memo += c;
            res = res.length < memo.length ? memo : res;
            // console.log(memo, res)
        }
        return res.length;
    }
}
