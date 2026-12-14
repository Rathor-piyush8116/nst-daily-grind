# Your code here
# using for loop

# n,m = map(int, input().split())
# matrix=[]
# for _ in range(n):
#   row = list(map(int, input().split()))
#   matrix.append(row)
# for i in range(n):
#   row_sum = 0
#   for j in range(m):
#     row_sum+=matrix[i][j]
#   print(row_sum)

# using while loop

n,m = map(int, input().split())
matrix = []
i = 0
while i < n:
  row = list(map(int, input().split()))
  matrix.append(row)
  i += 1
r = 0
while r < n:
  row_sum = 0
  c = 0
  while c < m:
    row_sum += matrix[r][c]
    c += 1
  print(row_sum)
  r += 1