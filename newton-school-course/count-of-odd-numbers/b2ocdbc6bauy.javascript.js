// ─── 2 ───
n = int(input())
arr = list(map(int, input().split()))

odd_count = 0

for num in arr:
    if num % 2 != 0:
        odd_count+=1
print(odd_count)

// ─── 3 ───
5 
1 2 3 4 5