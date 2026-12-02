S = input()
c1 = len([c for c in S if c.isalpha()])
c2 = len([c for c in S if 65 <= ord(c) <= 90 or 97 <= ord(c) <= 122])
print(c1, c2)