// ─── 22 ───
# Your code here
nums = list(map(int, input().split()))

min_val = nums[0]
for num in nums[1:]:
    if num < min_val:
        min_val = num

print(min_val)

// ─── 23 ───
5 5 5 10 10 2