class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const map = new Map<number, number>();
        for (let x = 0; x < nums.length; x++) {
            if (map.has(nums[x])) {
                return [map.get(nums[x])!, x]
            }
            //targeted number, index
            map.set(target - nums[x], x)
        }
        return [];
    }
}
