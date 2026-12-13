// ─── 2 ───
n,m = map(int,input().split())
for i in range(n):
    arr = list(map(int,input().split()))

    mat=[]
    for i in range(len(arr)):
        mat.append(arr[i])
    print(*mat)

// ─── 12 ───
1 2
3 4
5 6