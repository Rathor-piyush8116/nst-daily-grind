// ─── 47 ───
s1 = input().strip()
print("YES" if len([c for c in s1 if not ("0" <= c <= "9")]) == 0 else "NO")

// ─── 50 ───
Traceback (most recent call last):
  File "/box/script.py", line 4, in <module>
    assert 1 <= len(s1) <= 1000
                    ^^
NameError: name 's1' is not defined. Did you mean: 's'?

Exited with error status 1