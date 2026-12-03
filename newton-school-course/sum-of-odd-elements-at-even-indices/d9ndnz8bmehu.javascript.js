// ─── 17 ───
# Your code here
nums = list(map(int, input().split()))

total = 0
for i in range(0, len(nums), 2):
    if nums[i] % 2 != 0:
        total += nums[i]

print(total)

// ─── 20 ───
12