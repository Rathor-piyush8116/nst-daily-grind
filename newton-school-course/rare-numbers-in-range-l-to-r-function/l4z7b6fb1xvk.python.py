// ─── 2 ───
L, R, X = map(int, input().split())
for i in range(L, R + 1):
    num = i
    is_rare = True
    while num > 0:
        digit = num % 10
        if digit % X != 0:
            is_rare = False
            break
        num = num // 10
    if is_rare:
        print(i, end=" ")

// ─── 9 ───
22 24 26 28