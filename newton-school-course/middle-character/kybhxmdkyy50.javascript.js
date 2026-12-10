# Your code here
w= input().strip()
m = len(w)//2
if w[m] in "aeiou":
    print("vowel")
else:
    print("consonant")