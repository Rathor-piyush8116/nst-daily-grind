n = int(input())
mat = [list(map(int, input().split())) for _ in range(n)]
mx = mat[0][0]
_ = [mx := mat[i][j] if mat[i][j] > mx else mx for i in range(n) for j in range(n) if i in (0, n - 1) or j in (0, n - 1) or i == j or i + j == n - 1]
print(mx)