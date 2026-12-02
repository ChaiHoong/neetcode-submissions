class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let set= new Set<number>();
        for (let x = 0; x < nums.length; x++){
            
            if(set.has(nums[x])) {
                return true;
            }
            //if dont have yet
            set.add(nums[x])
        }
        return false
    }
}
