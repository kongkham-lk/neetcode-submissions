class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        res, l, mem = 0, 0, {}
        for r in range(len(s)):
            mem[s[r]] = mem.get(s[r], 0) + 1
            if ((r-l+1) - max(mem.values()) > k):
                mem[s[l]] -= 1
                l += 1
            res = max(res, r-l+1)
        return res