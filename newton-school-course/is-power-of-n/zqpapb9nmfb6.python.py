def is_power_of_n(nums, n):
    # Base case: n^0 = 1, so 1 is always a power of any positive integer n
    if nums == 1:
        return True
    
    # Failure base cases:
    # - nums < 1 means it divided past 1 without hitting 1
    # - n == 1 means nums > 1 can never be a power of 1 (1^k is always 1)
    # - nums % n != 0 means nums is not evenly divisible by n
    if nums < 1 or n == 1 or nums % n != 0:
        return False
    
    # Recursive step: check if (nums // n) is a power of n
    return is_power_of_n(nums // n, n)