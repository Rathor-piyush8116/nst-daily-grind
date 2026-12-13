// ─── 2 ───
n = int(input())
original = n
rev = 0
while n > 0:
    digit = n % 10
    rev = rev * 10 + digit
    n //= 10
if original == rev:
    print("Yes")
else:
    print("No")

// ─── 6 ───
Yes