// ─── 2 ───
# Your code here
n = int(input().strip())

for r in range(n):
    row = []
    for c in range(n):
        if r == 0 or r == n - 1 or c == 0 or c == n - 1:
            row.append("* ")
        else:
            row.append("  ")
    print("".join(row))

// ─── 3 ───
5