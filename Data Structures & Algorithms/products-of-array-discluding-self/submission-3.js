class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        // [1,1,2,8]
        // [48,24,6,1]
        // [48,24,12,8]
        let preList = new Array(nums.length).fill(1);
        let posList = new Array(nums.length).fill(1);
        let tmpProd = 1;
        // console.log(preList, posList);
        for (let i = 1; i < nums.length; i++) {
            tmpProd *= nums[i-1];
            preList[i] = tmpProd;
            // console.log(tmpProd, preList);
        }
        // console.log(preList);
        tmpProd = 1;
        for (let i = nums.length-2; i >=0; i--) {
            tmpProd *= nums[i+1];
            posList[i] = tmpProd;
        }
        // console.log(posList);
        let res = []
        for (let i = 0; i < nums.length; i++) {
            res.push(preList[i] * posList[i]);
        }
        return res;
    }
}
