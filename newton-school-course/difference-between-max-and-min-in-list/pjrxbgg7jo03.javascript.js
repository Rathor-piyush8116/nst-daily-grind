arr = list(map(int, input().split()))
mx = arr[0]
mn = arr[0]
_ = [mx := x if x > mx else mx for x in arr]
_ = [mn := x if x < mn else mn for x in arr]
print(mx - mn)