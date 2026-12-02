x = int(input())
arr = list(map(int, input().split()))
ans = -1
_ = [ans := i for i, v in enumerate(arr) if v == x]
print(ans)