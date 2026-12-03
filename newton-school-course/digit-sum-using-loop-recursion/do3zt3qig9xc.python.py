// ─── 37 ───
def sum_of_digits(N):
    total = 0
    while N>0:
        total += N%10
        N //= 10
    return total

// ─── 38 ───
28393