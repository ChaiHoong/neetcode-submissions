class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        list = {}
        if (len(s) != len(t)): return False
        for x in s:
            list[x] = list.get(x, 0) + 1
        for y in t:
            if list.get(y, 0) == 0: return False
            list[y] -= 1
        return True