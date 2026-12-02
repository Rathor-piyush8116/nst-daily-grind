# Your code here
nums = list(map(int, input().split()))
target = int(input())

frequency = 0
for num in nums:
    if num == target:
        frequency += 1

print(frequency)