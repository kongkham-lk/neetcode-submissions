class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let memo = new Map();
        let temp = [];
        let res = [];
        for (let n of nums) {
            memo.set(n, (memo.get(n) || 0) + 1);
        }
        for (let i = 0; i < nums.length+1; i++) {
            temp.push([]);
        }
        for (let k of memo.keys()) {
            temp[memo.get(k)].push(k);
        }
        for (let i = temp.length-1; i >= 0; i--) {
            if (temp[i].length > 0) {
                for (let v of temp[i]) {
                    if (res.length >= k) {
                        return res;
                    }
                    res.push(v);
                }
            }
        }
        return res;
    }
}
