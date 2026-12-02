class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums: number[]): number {
        let max = 0;
        let allTimeMax = 0;
        nums.forEach(x => {
            max = x == 1 ? max+=1 : 0;
            allTimeMax = Math.max(max, allTimeMax)
        })
        return allTimeMax;
    }
}
