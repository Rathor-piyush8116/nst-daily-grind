arr = list(map(int, input().split()))
print(*[x * x if x % 2 == 0 else x * x * x for x in arr])