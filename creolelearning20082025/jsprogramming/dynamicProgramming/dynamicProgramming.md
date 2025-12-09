# Types of Dynamic Programming Solutions

Dynamic Programming can be solved in two main approaches, with possible optimizations:

---

## 1. Top-Down (Memoization)

- Recursive approach with caching.
- Only computes subproblems that are needed.

---

## 2. Bottom-Up (Tabulation)

- Iterative approach with a DP table.
- Builds solutions from the smallest subproblems.

---

# Optimizations (Apply to Either Approach)

### A. Optimized Space

- Reduce memory by keeping only the required states.
- Example: Fibonacci needs only the last 2 values.
- Can be applied to both **top-down** and **bottom-up**.

### B. State Compression

- Compress the state representation using **bitmasks, rolling arrays, etc.**
- Example: Traveling Salesman Problem (TSP) with bitmask DP.
- Usually applied in **bottom-up**, but memoized recursion with bitmasks is also common.

---

# Summary

- **Main Approaches**

  1. Top-Down (Memoization)
  2. Bottom-Up (Tabulation)

- **Optimizations (on top of the main approaches)**
  - Optimized Space
  - State Compression

# Basic Problems in Dynamic Programming

Here are some of the most common and fundamental DP problems:

---

## 1. Fibonacci Sequence

- Problem: Find the `n`th Fibonacci number.
- Purpose: Introduces memoization and tabulation basics.

---

## 2. Climbing Stairs

- Problem: Count the number of ways to climb `n` steps when you can take 1 or 2 steps.
- Purpose: Classic variation of Fibonacci.

---

## 3. Coin Change

- Problem: Find the minimum number of coins (or total ways) to make a given sum.
- Purpose: Teaches optimization and combinatorial counting.

---

## 4. Knapsack Problem

- Problem: Maximize value with given weight capacity.
- Purpose: Introduces DP with multiple dimensions (weight, items).

---

## 5. Longest Common Subsequence (LCS)

- Problem: Find the longest subsequence common to two strings.
- Purpose: Fundamental string DP problem.

---

## 6. Longest Increasing Subsequence (LIS)

- Problem: Find the longest increasing subsequence in an array.
- Purpose: Teaches sequence analysis with DP.

---

## 7. Matrix Chain Multiplication

- Problem: Find the most efficient way to multiply a sequence of matrices.
- Purpose: Introduces DP with partitioning and intervals.

---

## 8. Edit Distance (Levenshtein Distance)

- Problem: Find minimum number of operations (insert, delete, replace) to transform one string into another.
- Purpose: Teaches 2D DP with real-world applications.

---

## 9. Subset Sum / Partition Problem

- Problem: Check if a subset with a given sum exists (or partition into equal subsets).
- Purpose: Classic decision-based DP problem.

---

## 10. Grid Path Problems

- Problem: Count paths in a grid (with/without obstacles, minimum cost path, etc.).
- Purpose: Teaches DP in 2D grids.

---

# Summary

These problems form the **foundation of Dynamic Programming**:

- **Sequences:** Fibonacci, Climbing Stairs, LIS
- **Optimization:** Knapsack, Coin Change, Matrix Chain
- **String Problems:** LCS, Edit Distance
- **Decision Problems:** Subset Sum, Partition
- **Grid Problems:** Grid Paths (count/min-cost)
