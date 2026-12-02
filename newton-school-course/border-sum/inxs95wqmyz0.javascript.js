// ─── 2 ───
n, m = map(int, input().split())
mat = [list(map(int, input().split())) for _ in range(n)]
t = 0
_ = [t := t + mat[i][j] for i in range(n) for j in range(m) if i in (0, n - 1) or j in (0, m - 1)]
print(t)

// ─── 7 ───
Blocked: Blocked: Use of built-in 'sum' function is not allowed!