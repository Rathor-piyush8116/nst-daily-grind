def calculate_diagonal_sum(matrix):
    n = len(matrix)
    t = 0
    _ = [t := t + matrix[i][i] + (matrix[i][n - 1 - i] if i != n - 1 - i else 0) for i in range(n)]
    return t