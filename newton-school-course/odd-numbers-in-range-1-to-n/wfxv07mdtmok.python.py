// ─── 2 ───
def print_odd(current, n):
    if current > n:
        return
    if current % 2 != 0:
        print(current, end=" ")
    print_odd(current + 1, n)

n = int(input().strip())
print_odd(1, n)

// ─── 3 ───
5