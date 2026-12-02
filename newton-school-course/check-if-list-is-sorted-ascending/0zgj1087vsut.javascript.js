a = list(map(int, input().split()))
print(len([i for i in range(len(a) - 1) if a[i] >= a[i + 1]]) == 0)