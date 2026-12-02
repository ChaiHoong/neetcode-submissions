class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const map1 = new Map<string, number>();
        if (s.length != t.length) return false;
        for (let x = 0; x < s.length; x++) {
            const sKey = s.substring(x, x+1);
            map1.set(sKey, (map1.get(sKey) ?? 0)+1)
        }
        for (let x = 0; x < s.length; x++) {
            const tKey = t.substring(x, x+1);
            const count = map1.get(tKey) ?? 0;
            if (count == 0) return false;
            map1.set(tKey, count-1)
        }
        return true;
    }
}
