class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    getKey(s) {
        let key = new Array(26).fill(0);
        for (let c of s) {
            key[c.charCodeAt(0) - 'a'.charCodeAt(0)]++;
        }
        return key.join(',');
    }

    groupAnagrams(strs) {
        let memo = new Map();
        for (let s of strs) {
            let key = this.getKey(s);
            let val = memo.get(key) || [];
            val.push(s);
            memo.set(key, val);
        }
        return [...memo.values()];
    }
}
