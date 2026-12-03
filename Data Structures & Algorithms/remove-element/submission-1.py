class Solution:
    def removeElement(self, nums: List[int], val: int) -> int:
        diffCount = 0
        for i in range(len(nums)):
            if (nums[i] != val):
                nums[diffCount] = nums[i]
                diffCount+=1
        return diffCount
