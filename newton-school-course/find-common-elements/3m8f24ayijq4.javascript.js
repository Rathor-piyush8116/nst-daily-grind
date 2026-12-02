l1 = list(map(int, input().split()))
l2 = set(map(int, input().split()))
print(*[x for x in l1 if x in l2])