n, m = map(int, input().split())
mat = [list(map(int, input().split())) for _ in range(n)]
t = 0
mx = mat[0][0]
_ = [(t := t + x, mx := x if x > mx else mx) for r in mat for x in r]
print(t)
print(mx)