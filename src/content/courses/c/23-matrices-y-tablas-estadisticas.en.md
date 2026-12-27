---
title: 'Matrices and Statistical Tables'
course: 'c'
slug: 'matrices-y-tablas-estadisticas'
description: 'Solve problems with matrices: row and column totals, maximums, diagonals, the transpose, and tables that classify and count data by two categories.'
order: 23
lang: 'en'
published: true
---

How many students of each major chose each shift? Which branch sold the most in each month? When a datum is classified by **two** criteria at once, the answer is a table. In C, a table is a matrix.

In the previous lesson you traversed a matrix and added up its columns. Here you will see the problems that show up again and again with matrices, and how to turn a list of loose data into a statistical table.

## Objectives

- Choose which index stays fixed and which one advances, depending on the question.
- Compute row, column and grand totals in a single traversal.
- Find the maximum of each row and of the whole matrix.
- Traverse the diagonals and transpose a matrix.
- Classify data by using their values as indexes.
- Read a table: marginal totals and percentages.

**Prerequisites:** `arreglos-unidimensionales-y-multidimensionales`, `operaciones-con-arreglos` and `modularizacion-subprogramas-y-funciones`.

## What stays fixed and what advances

Every traversal of a matrix `m[f][c]` is decided with one question: which index stays fixed? (`f` is the row, `c` is the column.)

| I want to traverse | Fixed | Advances |
| --- | --- | --- |
| row 2 | `f = 2` | `c` |
| column 1 | `c = 1` | `f` |
| the whole matrix, by rows | — | `f` in the outer loop, `c` in the inner one |
| the whole matrix, by columns | — | `c` in the outer loop, `f` in the inner one |

The index of the **outer** loop is the one that names the result. For a total per row, the outer loop walks over rows. For a total per column, it walks over columns.

## Row, column and grand totals

> A company records the sales of 3 branches over 4 quarters. Show the table with the total of each branch, of each quarter, and the grand total.

You could traverse the matrix three times, once per question. **Once** is also enough: each sale belongs to a row, to a column and to the total, so it is added in three places.

```text
set row_total[], column_total[] and total to 0
for f from 0 to ROWS - 1
    for c from 0 to COLUMNS - 1
        row_total[f] ← row_total[f] + m[f][c]
        column_total[c] ← column_total[c] + m[f][c]
        total ← total + m[f][c]
```

`row_total` has one slot per row and `column_total`, one per column. They are **arrays of accumulators**: many totals computed at the same time.

```c
#include <stdio.h>

#define ROWS 3
#define COLUMNS 4

int main(void) {
    int sales[ROWS][COLUMNS] = {
        {5, 3, 8, 2},
        {4, 6, 1, 7},
        {9, 0, 3, 5},
    };
    int row_total[ROWS] = {0};
    int column_total[COLUMNS] = {0};
    int total = 0;

    for (int f = 0; f < ROWS; f++) {
        for (int c = 0; c < COLUMNS; c++) {
            row_total[f] += sales[f][c];
            column_total[c] += sales[f][c];
            total += sales[f][c];
        }
    }

    for (int f = 0; f < ROWS; f++) {
        for (int c = 0; c < COLUMNS; c++) {
            printf("%4d", sales[f][c]);
        }
        printf(" |%4d\n", row_total[f]);
    }
    printf("-----------------+----\n");
    for (int c = 0; c < COLUMNS; c++) {
        printf("%4d", column_total[c]);
    }
    printf(" |%4d\n", total);
    return 0;
}
```

Output:

```text
   5   3   8   2 |  18
   4   6   1   7 |  18
   9   0   3   5 |  17
-----------------+----
  18   9  12  14 |  53
```

A free check: the sum of the row totals and the sum of the column totals must be the same. Here, 18 + 18 + 17 and 18 + 9 + 12 + 14 both give 53.

## Maximums: one per row or just one

*What was the best quarter of each branch?* asks for a maximum **per row**. *What was the best sale of all?* asks for **just one**. The difference is where you initialize:

```c
#include <stdio.h>

#define ROWS 3
#define COLUMNS 4

/* returns the column of the largest value in the row */
int column_of_maximum(const int m[][COLUMNS], int row) {
    int best = 0;
    for (int c = 1; c < COLUMNS; c++) {
        if (m[row][c] > m[row][best]) {
            best = c;
        }
    }
    return best;
}

int main(void) {
    const int sales[ROWS][COLUMNS] = {
        {5, 3, 8, 2},
        {4, 6, 1, 7},
        {9, 0, 3, 5},
    };
    int best_f = 0;
    int best_c = 0;

    for (int f = 0; f < ROWS; f++) {
        int c = column_of_maximum(sales, f);
        printf("Branch %d: quarter %d (%d)\n", f + 1, c + 1, sales[f][c]);
        if (sales[f][c] > sales[best_f][best_c]) {
            best_f = f;
            best_c = c;
        }
    }
    printf("Best sale: branch %d, quarter %d\n", best_f + 1, best_c + 1);
    return 0;
}
```

Output:

```text
Branch 1: quarter 3 (8)
Branch 2: quarter 4 (7)
Branch 3: quarter 1 (9)
Best sale: branch 3, quarter 1
```

The function keeps **where** the maximum is, not only how much it is worth. With the position you can get the value, but not the other way around.

The program solves the overall maximum by comparing the maximums of the rows: a large problem solved with the answers to the small ones.

## Diagonals of a square matrix

A **square** matrix has the same number of rows and columns. Its two diagonals are recognized by the relation between the indexes, with `N` rows:

| | c=0 | c=1 | c=2 | c=3 |
| --- | --- | --- | --- | --- |
| **f=0** | **P** | | | *S* |
| **f=1** | | **P** | *S* | |
| **f=2** | | *S* | **P** | |
| **f=3** | *S* | | | **P** |

- **Main** (P): the row equals the column, `m[i][i]`.
- **Secondary** (S): row and column add up to `N - 1`, `m[i][N - 1 - i]`.

That is why **one loop is enough**. Traversing the whole matrix and asking `if (f == c)` gives the same result, but takes `N * N` iterations to use `N` elements.

The elements with `c > f` are **above** the main diagonal, and those with `c < f` are **below** it.

```c
#include <stdio.h>

#define N 4

int main(void) {
    int m[N][N] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12},
        {13, 14, 15, 16},
    };
    int main_diagonal = 0;
    int secondary = 0;
    int above = 0;

    for (int i = 0; i < N; i++) {
        main_diagonal += m[i][i];
        secondary += m[i][N - 1 - i];
    }
    for (int f = 0; f < N; f++) {
        for (int c = f + 1; c < N; c++) {     /* only the columns to the right of f */
            above += m[f][c];
        }
    }
    printf("Main: %d\nSecondary: %d\nAbove: %d\n", main_diagonal, secondary, above);
    return 0;
}
```

Output:

```text
Main: 34
Secondary: 34
Above: 36
```

## Transposing: swapping rows and columns

The **transpose** of a matrix has in row `f` what the original has in column `f`. The element `m[f][c]` goes to `t[c][f]`, and a 2 × 3 matrix becomes a 3 × 2 one.

```c
#include <stdio.h>

int main(void) {
    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int t[3][2];

    for (int f = 0; f < 2; f++) {
        for (int c = 0; c < 3; c++) {
            t[c][f] = m[f][c];
        }
    }
    for (int f = 0; f < 3; f++) {
        for (int c = 0; c < 2; c++) {
            printf("%3d", t[f][c]);
        }
        printf("\n");
    }
    return 0;
}
```

Output:

```text
  1  4
  2  5
  3  6
```

A square matrix can be transposed **in place**, by swapping each element with its mirror. You must walk only one side of the diagonal: if you traversed the whole matrix, each pair would be swapped twice and end up as it started.

```c
for (int f = 0; f < N; f++) {
    for (int c = f + 1; c < N; c++) {
        int aux = m[f][c];
        m[f][c] = m[c][f];
        m[c][f] = aux;
    }
}
```

## Counting by category

So far the table was already given. In surveys and records, what you have is a **list of answers**, and you have to build the table.

Start with a single criterion:

> You have the answers to a survey, each one from 1 to 5. Count how many there are of each value.

You could write five counters and five `if`s. But the answer is a small number, and a small number can be an **index**: answer 4 adds one to `count[4]`.

```c
int count[6] = {0};          /* positions 1 to 5 are used */
for (int i = 0; i < n; i++) {
    count[answers[i]]++;
}
```

There is no `if` at all. The datum itself says where it is counted.

**The risk:** if a 9 shows up, the program writes outside the array. A datum used as an index is **validated first**, always.

## Two-way tables

With two criteria, each datum points to a row and a column:

> Each enrolment has a major (0 to 2) and a shift (0 morning, 1 afternoon, 2 night). Show how many there are of each combination, the total of each major, and what percentage of each major chose the night shift.

```text
set the table to 0
for each enrolment
    if the major and the shift are valid
        table[major][shift] ← table[major][shift] + 1
    else
        invalid ← invalid + 1
```

```c
#include <stdio.h>

#define MAJORS 3
#define SHIFTS 3

int main(void) {
    int major[] = {0, 1, 0, 2, 1, 0, 1, 1, 2, 0, 1, 7};
    int shift[] = {2, 0, 2, 1, 2, 0, 0, 2, 1, 2, 1, 0};
    int n = sizeof major / sizeof major[0];

    int table[MAJORS][SHIFTS] = {0};
    int invalid = 0;

    /* 1. classify */
    for (int i = 0; i < n; i++) {
        int f = major[i];
        int c = shift[i];
        if (f >= 0 && f < MAJORS && c >= 0 && c < SHIFTS) {
            table[f][c]++;
        } else {
            invalid++;
        }
    }

    /* 2. summarize and show */
    printf("  Major Morn.  Aft. Night  Total  %% night\n");
    for (int f = 0; f < MAJORS; f++) {
        int total = 0;
        printf("%7d", f);
        for (int c = 0; c < SHIFTS; c++) {
            printf("%6d", table[f][c]);
            total += table[f][c];
        }
        double night = total > 0 ? 100.0 * table[f][2] / total : 0.0;
        printf("%7d%9.1f\n", total, night);
    }
    printf("Invalid: %d\n", invalid);
    return 0;
}
```

Output:

```text
  Major Morn.  Aft. Night  Total  % night
      0     1     0     3      4     75.0
      1     2     1     2      5     40.0
      2     0     2     0      2      0.0
Invalid: 1
```

The program has two parts that are better kept separate. The first walks over the **data** and fills the table. The second walks over the **table** and answers questions. If tomorrow there are a million enrolments, the second part does not change and does not take any longer.

The totals of each row and each column are called **marginal totals**, because they are written in the margins. When you compute a percentage, always ask yourself **over which total**: "75 % of major 0 chose the night shift" uses the row total. "60 % of those who chose the night shift belong to major 0" would use the column total.

## The cost

Traversing a matrix of `F` rows and `C` columns costs `O(F * C)`. A diagonal costs `O(N)`. Classifying `n` data costs `O(n)`, no matter how many categories there are: each datum goes straight to its place.

## Common mistakes

- **Swapping the indexes.** `m[c][f]` in a matrix that is not square reads from the wrong place.
- **Initializing the accumulator in the wrong place.** A row total is set to 0 at the start of each row.
- **Starting the maximum at 0.** With negative values it gives a result that is not in the matrix. Start with an element of the row itself.
- **Using a datum as an index without validating it.** It is a write outside the array.
- **Not setting the table to zero.** The counters start with garbage.
- **Transposing in place while traversing the whole matrix.** It ends up the same as before.
- **Computing percentages with integer division** or without checking that the total is not 0.

## Summary

- The question decides which index stays fixed and which one advances.
- Arrays of accumulators compute all the totals in a single traversal.
- For a maximum it is better to keep the position.
- In a square matrix, the main diagonal is `m[i][i]` and the secondary one, `m[i][N - 1 - i]`.
- Transposing means taking `m[f][c]` to `t[c][f]`.
- To classify, the datum **is** the index, after validating it.
- A statistical table is built in one stage and analyzed in another.

## Practice exercises

### Exercise 1: follow the indexes

With `m = {{2, 7, 1}, {4, 0, 9}, {3, 5, 6}}`, what are these expressions worth? a) `m[1][2]`, b) the sum of the main diagonal, c) the sum of the secondary one, d) the sum of column 0.

<details><summary>Show solution</summary>

- a) 9: row 1, column 2.
- b) 2 + 0 + 6 = 8.
- c) 1 + 0 + 3 = 4.
- d) 2 + 4 + 3 = 9.

</details>

### Exercise 2: is it symmetric?

A square matrix is symmetric if it is equal to its transpose. Write a function that checks it without building the transpose and without comparing the same pair twice.

<details><summary>Show solution</summary>

```c
#include <stdbool.h>
#include <stdio.h>

#define N 3

bool is_symmetric(const int m[][N]) {
    for (int f = 0; f < N; f++) {
        for (int c = f + 1; c < N; c++) {
            if (m[f][c] != m[c][f]) {
                return false;
            }
        }
    }
    return true;
}

int main(void) {
    const int a[N][N] = {{1, 2, 3}, {2, 5, 6}, {3, 6, 9}};
    const int b[N][N] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    printf("%s\n", is_symmetric(a) ? "symmetric" : "not symmetric");
    printf("%s\n", is_symmetric(b) ? "symmetric" : "not symmetric");
    return 0;
}
```

Output:

```text
symmetric
not symmetric
```

There is no need to look at the diagonal: each element is its own mirror.

</details>

### Exercise 3: the best column

Given the sales matrix of the lesson, report the quarter with the largest total. Use a single loop to search for the maximum.

<details><summary>Show solution</summary>

```c
#include <stdio.h>

#define ROWS 3
#define COLUMNS 4

int main(void) {
    int sales[ROWS][COLUMNS] = {{5, 3, 8, 2}, {4, 6, 1, 7}, {9, 0, 3, 5}};
    int total[COLUMNS] = {0};

    for (int f = 0; f < ROWS; f++) {
        for (int c = 0; c < COLUMNS; c++) {
            total[c] += sales[f][c];
        }
    }
    int best = 0;
    for (int c = 1; c < COLUMNS; c++) {
        if (total[c] > total[best]) {
            best = c;
        }
    }
    printf("Quarter %d: %d\n", best + 1, total[best]);
    return 0;
}
```

Output:

```text
Quarter 1: 18
```

Once the totals are computed, the problem has become the maximum of an array.

</details>

### Exercise 4: a table by ranges

You have the ages and the level (1 to 3) of the students in a course. Build a table of level by age range: up to 17, from 18 to 25, and 26 or older. Use the ages `{16, 19, 22, 30, 17, 45, 18, 25}` and the levels `{1, 1, 2, 3, 2, 3, 1, 2}`.

<details><summary>Show solution</summary>

```c
#include <stdio.h>

#define LEVELS 3
#define RANGES 3

int age_range(int age) {
    if (age <= 17) {
        return 0;
    }
    return age <= 25 ? 1 : 2;
}

int main(void) {
    int age[] = {16, 19, 22, 30, 17, 45, 18, 25};
    int level[] = {1, 1, 2, 3, 2, 3, 1, 2};
    int n = sizeof age / sizeof age[0];
    int table[LEVELS][RANGES] = {0};

    for (int i = 0; i < n; i++) {
        if (level[i] >= 1 && level[i] <= LEVELS) {
            table[level[i] - 1][age_range(age[i])]++;
        }
    }
    for (int f = 0; f < LEVELS; f++) {
        printf("Level %d:", f + 1);
        for (int c = 0; c < RANGES; c++) {
            printf("%3d", table[f][c]);
        }
        printf("\n");
    }
    return 0;
}
```

Output:

```text
Level 1:  1  2  0
Level 2:  1  2  0
Level 3:  0  0  2
```

The age cannot be used directly as an index, because what matters is the range. A function turns the datum into its category. The level starts at 1, so 1 is subtracted from it.

</details>
