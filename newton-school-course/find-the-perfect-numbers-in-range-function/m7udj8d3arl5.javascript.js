// ─── 2 ───
# TODO: Define a function named 'is_perfect' that takes an
# integer and checks if it is a perfect number or not.
# def is_perfect(n):
#     total = 0
#     for i in range(1,n):
#         if n%i == 0:
#             total += i
#     return total == n
# a = int(input())
# b = int(input())
# for n in range(a,b+1):
#     if is_perfect(n):
#         print(n , end = " ")
a = int(input())
b = int(input())

for num in range(a, b + 1):
    total = 0

    for i in range(1, num):
        if num % i == 0:
            total += i

    if total == num:
        print(num, end=" ")






# TODO: Take input range from user and use 
# is_perfect function to find if number
# is perfect and print it

// ─── 11 ───
6 28