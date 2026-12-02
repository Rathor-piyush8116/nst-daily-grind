s = input().strip()
n = len(s)
print("YES" if n % 2 == 0 and s[:n // 2] == s[n // 2:] else "NO")