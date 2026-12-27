---
title: 'Control Break'
course: 'c'
slug: 'corte-de-control'
description: 'Process data grouped by a key: detect where each group ends, compute subtotals and totals, and solve problems with one and two break levels.'
order: 28
lang: 'en'
published: true
---

A sales listing with the subtotal of each branch, a card statement with the spending of each month, a register with the number of students per degree. All those reports have the same shape: the data comes **grouped** and something has to be done every time a group ends.

The algorithm that solves them is called a **control break**. It is one of the classic schemes of programming, and you will recognize it in many different statements.

## Objectives

- Recognize a control break problem from its statement.
- Identify the **key** that forms the groups.
- Write the scheme with two loops that share the index.
- Compute subtotals per group and grand totals.
- Extend the scheme to two break levels.
- Check that the last group is processed.

**Prerequisites:** [Nested statements](/en/courses/c/programacion-esquematica-y-sentencias-anidadas), [Structures](/en/courses/c/concepto-de-estructuras) (arrays of structures) and [Sorting arrays](/en/courses/c/ordenacion-de-arreglos).

## The problem

> A company records its sales: branch number, seller number and amount. The sales are sorted by branch. Show each branch with its number of sales and total amount, and at the end the company total.

| Branch | Seller | Amount |
| --- | --- | --- |
| 1 | 10 | 500 |
| 1 | 10 | 200 |
| 1 | 11 | 300 |
| 2 | 20 | 700 |
| 3 | 30 | 100 |
| 3 | 31 | 400 |
| 3 | 31 | 250 |

**Data:** the sales. **Results:** one line per branch and a grand total. **Constraints:** the sales come sorted by branch; you do not know how many branches there are or how many sales each one has.

Solve it by hand with a finger on the table. You go down the rows, adding. When the branch number **changes**, you write down the subtotal, go back to zero and carry on. That change is the **break**, and the value you watch to detect it is the **key**.

## The essential condition: grouped data

The control break works because all the sales of a branch are **together**. If they were mixed (1, 2, 1, 3, 2), every change of number would look like a new group and branch 1 would appear twice.

So the first thing to ask the statement is: *does the data come sorted by the key?* If it does not, you have to sort it first.

## Strategy: one loop per group, another inside the group

The problem splits in two:

1. **go through the groups**: while there are sales left, process one branch
2. **go through one group**: while there are sales left **and they still belong to the same branch**, accumulate

```text
total ← 0
i ← 0
while i < n
    current ← sales[i].branch
    subtotal ← 0
    while i < n and sales[i].branch = current
        subtotal ← subtotal + sales[i].amount
        i ← i + 1
    show current, subtotal
    total ← total + subtotal
show total
```

Read the scheme carefully, because every line is where it has to be:

- **Before the outer loop** you initialize what holds for the whole report: `total`.
- **At the start of each group** you save the key and initialize what holds for that group: `subtotal`.
- **In the inner loop** you accumulate and advance.
- **When the group ends** you show the subtotal and add it to the total.

Both loops use **the same index** `i`. The inner one advances through the array and the outer one carries on where the inner one stopped. The outer loop never does `i ← i + 1` on its own: if it did, it would skip the first sale of each group.

## Desk check

| `i` | `branch` | `current` | Same group? | `subtotal` | `total` |
| --- | --- | --- | --- | --- | --- |
| 0 | 1 | 1 | yes | 500 | 0 |
| 1 | 1 | 1 | yes | 700 | 0 |
| 2 | 1 | 1 | yes | 1000 | 0 |
| 3 | 2 | 1 | **no: break** | 1000 | 1000 |
| 3 | 2 | 2 | yes | 700 | 1000 |
| 4 | 3 | 2 | **no: break** | 700 | 1700 |
| 4 | 3 | 3 | yes | 100 | 1700 |
| 5 | 3 | 3 | yes | 500 | 1700 |
| 6 | 3 | 3 | yes | 750 | 1700 |
| 7 | (end) | 3 | **no: no sales left** | 750 | 2450 |

Position 3 appears twice: first it causes the break of branch 1 and then it opens branch 2. It is **looked at** twice, but **added** only once.

The last row is the one that causes most errors. The final group does not end because the key changes, but because **the data runs out**. The condition `i < n` of the inner loop takes care of that case.

## The program in C

```c
#include <stdio.h>

struct sale {
    int branch;
    int seller;
    int amount;
};

void report_by_branch(const struct sale sales[], int n) {
    int total = 0;
    int i = 0;

    while (i < n) {
        int current = sales[i].branch;
        int count = 0;
        int subtotal = 0;

        while (i < n && sales[i].branch == current) {
            count++;
            subtotal = subtotal + sales[i].amount;
            i++;
        }

        printf("Branch %d: %d sales, $%d\n", current, count, subtotal);
        total = total + subtotal;
    }

    printf("Total: $%d\n", total);
}

int main(void) {
    struct sale sales[] = {
        {1, 10, 500}, {1, 10, 200}, {1, 11, 300},
        {2, 20, 700},
        {3, 30, 100}, {3, 31, 400}, {3, 31, 250},
    };
    int n = sizeof sales / sizeof sales[0];

    report_by_branch(sales, n);
    return 0;
}
```

Output:

```text
Branch 1: 3 sales, $1000
Branch 2: 1 sales, $700
Branch 3: 3 sales, $750
Total: $2450
```

In the condition `i < n && sales[i].branch == current`, the **order matters**. Thanks to the short-circuit of `&&`, when `i` reaches `n`, `sales[n]`, which is outside the array, is not read.

## Two break levels

> Now the subtotal of each **seller** within their branch is also required. The sales are sorted by branch and, within each branch, by seller.

There are two keys: a **major** one (the branch) and a **minor** one (the seller). The strategy is the same, applied once more: within each branch there are groups of sellers.

```text
while there are sales left
    start the branch
    while there are sales left and it is the same branch
        start the seller
        while there are sales left and it is the same branch and the same seller
            accumulate and advance
        close the seller
    close the branch
close the report
```

There is one loop per level, plus the one that goes through everything. Each one **repeats the conditions of the outer ones** and adds its own.

Why ask about the branch in the seller loop? Because two branches could have the same seller number in neighbouring sales. If only the seller were checked, the sales of both would be added together.

```c
#include <stdio.h>

struct sale {
    int branch;
    int seller;
    int amount;
};

int main(void) {
    struct sale sales[] = {
        {1, 10, 500}, {1, 10, 200}, {1, 11, 300},
        {2, 11, 700},
        {3, 30, 100}, {3, 31, 400}, {3, 31, 250},
    };
    int n = sizeof sales / sizeof sales[0];
    int total = 0;
    int i = 0;

    while (i < n) {
        int branch = sales[i].branch;
        int branch_total = 0;
        printf("Branch %d\n", branch);

        while (i < n && sales[i].branch == branch) {
            int seller = sales[i].seller;
            int seller_total = 0;

            while (i < n && sales[i].branch == branch && sales[i].seller == seller) {
                seller_total = seller_total + sales[i].amount;
                i++;
            }

            printf("  Seller %d: $%d\n", seller, seller_total);
            branch_total = branch_total + seller_total;
        }

        printf("  Subtotal: $%d\n", branch_total);
        total = total + branch_total;
    }

    printf("Total: $%d\n", total);
    return 0;
}
```

Output:

```text
Branch 1
  Seller 10: $700
  Seller 11: $300
  Subtotal: $1000
Branch 2
  Seller 11: $700
  Subtotal: $700
Branch 3
  Seller 30: $100
  Seller 31: $650
  Subtotal: $750
Total: $2450
```

In this data, seller 11 closes branch 1 and opens branch 2: exactly the case that needs checking.

Notice how the values go up. The inner loop adds amounts, the middle one adds **seller subtotals** and the outer one adds **branch subtotals**. Each amount is added once at its level and then goes up summarized.

## Questions about the groups

Many statements ask something about the groups and not about the sales: *which branch sold the most?* The answer is computed **when each group is closed**, once the subtotal is complete:

```c
#include <stdio.h>

struct sale {
    int branch;
    int seller;
    int amount;
};

int main(void) {
    struct sale sales[] = {
        {1, 10, 500}, {1, 10, 200}, {2, 20, 900}, {3, 30, 100}, {3, 31, 400},
    };
    int n = sizeof sales / sizeof sales[0];
    int best_branch = 0;
    int best_amount = -1;
    int i = 0;

    while (i < n) {
        int current = sales[i].branch;
        int subtotal = 0;
        while (i < n && sales[i].branch == current) {
            subtotal = subtotal + sales[i].amount;
            i++;
        }
        if (subtotal > best_amount) {
            best_amount = subtotal;
            best_branch = current;
        }
    }

    if (n > 0) {
        printf("Best branch: %d ($%d)\n", best_branch, best_amount);
    }
    return 0;
}
```

Output:

```text
Best branch: 2 ($900)
```

Comparing inside the inner loop would be a mistake: you would be comparing half-added subtotals.

To decide where each action goes, ask yourself **what it is about**: one sale (inner loop), one group (when opening or closing it) or the whole report (before or after the loops).

## The cost

Although there are nested loops, the algorithm **is not** `O(n²)`. The index only advances and each sale is processed once: it is `O(n)`, with one, two or three levels. The extra memory is a few variables.

If the data does not come sorted, you have to add the cost of sorting it, which with the methods of the previous lesson is `O(n²)`. In `ordenamiento-eficiente` you will see how to lower it.

## Common mistakes

- **Applying it to ungrouped data.** The same group appears several times. Sort by the key first.
- **Initializing the subtotal outside the outer loop.** Each group drags along what the previous ones accumulated.
- **Forgetting `i < n` in an inner loop.** The last group reads outside the array.
- **Putting `i < n` after** `sales[i].branch == current`. The invalid read has already happened.
- **Advancing `i` in the outer loop.** The first sale of each group is lost.
- **Comparing with `sales[i - 1]` carelessly.** With `i` equal to 0 there is no previous one.
- **With two levels, checking only the minor key.** Groups with different major keys get mixed.

## Summary

- A control break processes data **grouped by a key** and acts when the key changes.
- It requires the data to be sorted, or at least grouped, by that key.
- It uses a loop per group and another inside the group, which share the index.
- What belongs to the group is initialized when opening it and reported when closing it.
- Each extra level adds a loop that repeats the conditions of the outer ones.
- The last group ends because the data runs out.
- Its cost is `O(n)`.

## Practice exercises

### Exercise 1: do the desk check

With the keys `{4, 4, 7, 7, 7, 9}` and the amounts `{10, 20, 5, 5, 5, 40}`, what does the first program show? How many times is the condition of the outer loop evaluated?

<details><summary>Show solution</summary>

```text
Branch 4: 2 sales, $30
Branch 7: 3 sales, $15
Branch 9: 1 sales, $40
Total: $85
```

The outer condition is evaluated 4 times: three true, one per group, and one false at the end.

</details>

### Exercise 2: average per subject

Given an array of grades sorted by subject (`struct grade { int subject; int value; }`), show the average of each subject with two decimals and how many subjects there are. Use `{1,8}, {1,6}, {2,10}, {3,4}, {3,7}, {3,7}`.

<details><summary>Show solution</summary>

```c
#include <stdio.h>

struct grade {
    int subject;
    int value;
};

int main(void) {
    struct grade grades[] = {{1, 8}, {1, 6}, {2, 10}, {3, 4}, {3, 7}, {3, 7}};
    int n = sizeof grades / sizeof grades[0];
    int subjects = 0;
    int i = 0;

    while (i < n) {
        int current = grades[i].subject;
        int sum = 0;
        int count = 0;
        while (i < n && grades[i].subject == current) {
            sum = sum + grades[i].value;
            count++;
            i++;
        }
        printf("Subject %d: %.2f\n", current, (double) sum / count);
        subjects++;
    }

    printf("Subjects: %d\n", subjects);
    return 0;
}
```

Output:

```text
Subject 1: 7.00
Subject 2: 10.00
Subject 3: 6.00
Subjects: 3
```

`count` is never 0: a group is opened because there is at least one grade.

</details>

### Exercise 3: find the errors

This fragment has two errors. What does each one show or cause?

```c
int i = 0;
int subtotal = 0;
while (i < n) {
    int current = sales[i].branch;
    while (sales[i].branch == current) {
        subtotal = subtotal + sales[i].amount;
        i++;
    }
    printf("%d: %d\n", current, subtotal);
}
```

<details><summary>Show solution</summary>

1. `subtotal` is initialized only once. With the sales of the lesson it would show 1000, 1700 and 2450: the amounts pile up from one group to the next. It has to be 0 at the start of each group.
2. `i < n` is missing in the inner loop. In the last group it reads outside the array, which is undefined behaviour.

</details>

### Exercise 4: the longest run

Given an array of integers, report the value that appears the most times **in a row** and how many. With `{2, 2, 5, 5, 5, 2, 9, 9}` it must show `5 appears 3 times in a row`. Do you need to sort the data?

<details><summary>Show solution</summary>

```c
#include <stdio.h>

int main(void) {
    int v[] = {2, 2, 5, 5, 5, 2, 9, 9};
    int n = sizeof v / sizeof v[0];
    int best_value = 0;
    int best_length = 0;
    int i = 0;

    while (i < n) {
        int current = v[i];
        int length = 0;
        while (i < n && v[i] == current) {
            length++;
            i++;
        }
        if (length > best_length) {
            best_length = length;
            best_value = current;
        }
    }

    printf("%d appears %d times in a row\n", best_value, best_length);
    return 0;
}
```

Output:

```text
5 appears 3 times in a row
```

There is no need to sort. Here a group is a run of equal neighbouring values, and 2 forms two different runs. Sorting would change the problem.

</details>
