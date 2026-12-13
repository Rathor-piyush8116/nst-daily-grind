// ─── 2 ───
n = int(input())
mat = []
for _ in range(n):
    row = list(map(int, input().split()))
  mat.append(row)
max_diag = 0
for i in range(n):
  for j in range(n):
    if i == j or i + j == n - 1:
      if mat[i][j] > max_diag:
        max_diag = mat[i][j].

// ─── 3 ───
3
1 2 3
4 9 3
10 5 9