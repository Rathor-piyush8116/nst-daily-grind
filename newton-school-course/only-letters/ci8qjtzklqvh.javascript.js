s1 = input().strip()
print("YES" if len([c for c in s1 if not ("a" <= c <= "z" or "A" <= c <= "Z")]) == 0 else "NO")