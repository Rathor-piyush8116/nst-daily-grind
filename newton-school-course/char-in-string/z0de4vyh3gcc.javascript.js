s = input().strip()
c = input().strip()
print("Yes" if len([ch for ch in s if ch == c]) > 0 else "No")