// ─── 2 ───
# Your code here
L = int(input())
R = int(input())
def add_ab(L,R):
    if L > R:
        return 0
    if R == L:
        return L
    return L + add_ab(L+1,R)
print(add_ab(L,R))

// ─── 3 ───
5
10