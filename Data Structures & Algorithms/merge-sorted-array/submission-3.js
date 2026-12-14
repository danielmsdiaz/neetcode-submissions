class Solution {
    /**
     * @param {number[]} nums1
     * @param {number} m
     * @param {number[]} nums2
     * @param {number} n
     * @return {void} Do not return anything, modify nums1 in-place instead.
     */
    merge(nums1, m, nums2, n) {        
        let left = 0

        while(left < n){
            nums1.pop();
            left++
        }

        for(let i = nums2.length - 1; i >= 0; i--){
            nums1.unshift(nums2[i]);
        }

        nums1.sort((a, b) => a - b);
    }
}
