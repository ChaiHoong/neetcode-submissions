class Solution:
    def removeElement(self, nums: List[int], val: int) -> int:
        diffCount = 0
        for i in range(len(nums)):
            # if not part of nums already, add to new list
            if (nums[i] != val):
                stored = nums[diffCount]
                nums[diffCount] = nums[i]
                # nums[i] = stored
                diffCount+=1
        return diffCount
