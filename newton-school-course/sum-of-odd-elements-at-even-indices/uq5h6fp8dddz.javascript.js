# Your code here
nums = list(map(int, input().split()))

odd_at_even_index_sum = sum(nums[i] for i in range(0, len(nums), 2) if nums[i] % 2 != 0)

print(odd_at_even_index_sum)