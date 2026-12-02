n = int(input())
mat = [list(map(int, input().split())) for _ in range(n)]
t = 0
_ = [t := t + mat[i][j] for i in range(n) for j in range(n) if i in (0, n - 1) or j in (0, n - 1) or i == j or i + j == n - 1]
print(t)