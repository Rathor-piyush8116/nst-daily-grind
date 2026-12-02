// ─── 34 ───
n, m = map(int, input().split())
mat = [list(map(int, input().split())) for _ in range(n)]
print(*[(mx := r[0], [mx := x if x > mx else mx for x in r], mx)[-1] for r in mat], sep=chr(10))

// ─── 37 ───
Error: unterminated string literal (detected at line 5) (<unknown>, line 5)