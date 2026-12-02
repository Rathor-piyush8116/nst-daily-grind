// ─── 2 ───
arr = list(map(int, input().split()))

idx, val = map(int, input().split())
arr[idx] = val
print(arr)

val = int(input())
arr.append(val)
print(arr)

idx, val = map(int, input().split())
arr.insert(idx, val)
print(arr)

vals = list(map(int, input().split()))
arr.extend(vals)
print(arr)

val = int(input())
arr.remove(val)
print(arr)

idx = int(input())
arr.pop(idx)
print(arr)

arr.clear()
print(arr)

// ─── 3 ───
1 2 3 4
1 2
2
3 4
5 6
3
3