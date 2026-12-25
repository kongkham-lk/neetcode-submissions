class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        if len(s1) > len(s2): return False
        
        mem1 = [0] * 26;
        mem2 = [0] * 26;
        for i in range(len(s1)):
            mem1[ord(s1[i])-ord('a')] += 1
            mem2[ord(s2[i])-ord('a')] += 1
            # print(s1[i], "".join(map(str, mem1)), s2[i], "".join(map(str, mem2)))
        
        if "".join(map(str, mem1)) == "".join(map(str, mem2)): return True
        for i in range(len(s1), len(s2)):
            mem2[ord(s2[i-len(s1)])-ord('a')] -= 1
            mem2[ord(s2[i])-ord('a')] += 1
            # print(i-len(s1), i, "".join(map(str, mem1)), "".join(map(str, mem2)))
            if "".join(map(str, mem1)) == "".join(map(str, mem2)): return True
        return False