// ─── 6 ───
S = input().strip()
print(*[S[i] for i in range(len(S) - 1, -1, -1)], sep=chr(10))

// ─── 9 ───
Traceback (most recent call last):
  File "/box/script.py", line 27, in <module>
    raise ValueError("Use of slicing (like s[a:b], s[::-1], etc.) is not allowed.")
ValueError: Use of slicing (like s[a:b], s[::-1], etc.) is not allowed.

Exited with error status 1