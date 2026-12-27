---
title: 'Matching and Merging'
course: 'c'
slug: 'apareo-y-mezcla'
description: 'Walk two sorted sequences at the same time: merge them into one, find matches and differences, and handle repeated keys and sequences that end early.'
order: 29
lang: 'en'
published: true
---

You have two sorted lists: the students enrolled in a course and the ones who paid the fee. Who owes money? Who paid without enrolling? You can search for each enrolled student in the whole other list, or you can put one finger on each list and go down both **at the same time**.

The second idea is called **matching**. Its best known variant, **merging**, joins two sorted sequences into a single one that is also sorted.

## Objectives

- Walk two sorted sequences with one index for each.
- Merge two sorted arrays into one.
- Tell apart the three cases of matching: only in the first, only in the second and in both.
- Process what is left when one sequence ends first.
- Match when a key is repeated in one of the sequences.
- Compare the cost of matching with searching element by element.

**Prerequisites:** [Control break](/en/courses/c/corte-de-control), [Sorting arrays](/en/courses/c/ordenacion-de-arreglos), [Searching in arrays](/en/courses/c/busqueda-en-arreglos) (complexity) and [Structures](/en/courses/c/concepto-de-estructuras).

## Merging two sorted arrays

> Given `a = {2, 5, 8, 12}` and `b = {3, 5, 9}`, both sorted from smallest to largest, build `c` with all the elements, also sorted.

**The key observation:** since both are sorted, the smallest of all the remaining elements is the first of `a` or the first of `b`. There is no need to look at anything else.

**Strategy:** one index in each array. Compare the two pointed elements, copy the smaller one and advance **only** in the array it was copied from.

```text
i ← 0, j ← 0, k ← 0
while i < n and j < m
    if a[i] <= b[j]
        c[k] ← a[i], i ← i + 1
    else
        c[k] ← b[j], j ← j + 1
    k ← k + 1
copy what is left of a
copy what is left of b
```

Desk check:

| `a[i]` | `b[j]` | Copied | Advances | `c` |
| --- | --- | --- | --- | --- |
| 2 | 3 | 2 | `i` | 2 |
| 5 | 3 | 3 | `j` | 2 3 |
| 5 | 5 | 5 (from `a`) | `i` | 2 3 5 |
| 8 | 5 | 5 (from `b`) | `j` | 2 3 5 5 |
| 8 | 9 | 8 | `i` | 2 3 5 5 8 |
| 12 | 9 | 9 | `j` | 2 3 5 5 8 9 |
| 12 | (end) | 12 | `i` | 2 3 5 5 8 9 12 |

In the last row `b` has already ended. What is left of `a` is copied without comparing: it is already sorted and greater than everything copied.

```c
#include <stdio.h>

/* c must have room for n + m elements */
void merge(const int a[], int n, const int b[], int m, int c[]) {
    int i = 0;
    int j = 0;
    int k = 0;

    while (i < n && j < m) {
        if (a[i] <= b[j]) {
            c[k] = a[i];
            i++;
        } else {
            c[k] = b[j];
            j++;
        }
        k++;
    }
    while (i < n) {          /* something left in a */
        c[k] = a[i];
        i++;
        k++;
    }
    while (j < m) {          /* something left in b */
        c[k] = b[j];
        j++;
        k++;
    }
}

int main(void) {
    int a[] = {2, 5, 8, 12};
    int b[] = {3, 5, 9};
    int c[7];

    merge(a, 4, b, 3, c);
    for (int k = 0; k < 7; k++) {
        printf("%d ", c[k]);
    }
    printf("\n");
    return 0;
}
```

Output:

```text
2 3 5 5 8 9 12 
```

Of the two final loops **only one** runs: the first loop ends when one of the two arrays runs out. There is no need to find out which one, because the condition of the other will be false from the start.

The `<=` makes the element of `a` go out first on a tie. So the merge is **stable**, the property you saw with sorting.

## Matching: comparing two lists by their key

Merging is copying. In **matching** what matters is the relationship between the elements of the two sequences.

> We have the student IDs of the enrolled students and of those who paid the fee, both sorted and without repeats. Report who is up to date, who owes and which payments do not belong to an enrolled student.

When comparing the pointed IDs there are three cases:

| Comparison | Meaning | Action | Advances |
| --- | --- | --- | --- |
| `enrolled < payment` | the enrolled student is not among the payments | owes | enrolled |
| `enrolled > payment` | the payment has no enrolled student | report it | payments |
| `enrolled = payment` | both are there | up to date | **both** |

The first case deserves an explanation. How do we know that the enrolled student with ID 103 did not pay, if we have not looked at all the payments? Because the pointed payment is 105 and the list is sorted: the ones that follow are even greater. If 103 has not appeared, it never will.

```c
#include <stdio.h>

void report(const int enrolled[], int n, const int payments[], int m) {
    int i = 0;
    int j = 0;

    while (i < n && j < m) {
        if (enrolled[i] < payments[j]) {
            printf("%d owes the fee\n", enrolled[i]);
            i++;
        } else if (enrolled[i] > payments[j]) {
            printf("%d paid without enrolling\n", payments[j]);
            j++;
        } else {
            printf("%d is up to date\n", enrolled[i]);
            i++;
            j++;
        }
    }
    while (i < n) {
        printf("%d owes the fee\n", enrolled[i]);
        i++;
    }
    while (j < m) {
        printf("%d paid without enrolling\n", payments[j]);
        j++;
    }
}

int main(void) {
    int enrolled[] = {101, 103, 105, 108, 110};
    int payments[] = {101, 105, 106, 108};

    report(enrolled, 5, payments, 4);
    return 0;
}
```

Output:

```text
101 is up to date
103 owes the fee
105 is up to date
106 paid without enrolling
108 is up to date
110 owes the fee
```

In the final loops, each remainder is treated as in its case of the main loop. If there are no payments left, all the remaining enrolled students owe the fee.

## A high key to avoid repeating code

In the previous program, the final loops repeat two of the cases. There is a way to avoid it: when a sequence ends, pretend that its key is **greater than any other**. The other sequence will always be smaller and will be processed to the end.

```c
#include <limits.h>
#include <stdio.h>

/* returns the key at position i, or INT_MAX if the sequence has ended */
int key(const int v[], int n, int i) {
    return i < n ? v[i] : INT_MAX;
}

int main(void) {
    int enrolled[] = {101, 103, 105, 108, 110};
    int payments[] = {101, 105, 106, 108};
    int n = 5;
    int m = 4;
    int i = 0;
    int j = 0;

    while (i < n || j < m) {
        int a = key(enrolled, n, i);
        int b = key(payments, m, j);

        if (a < b) {
            printf("%d owes the fee\n", a);
            i++;
        } else if (a > b) {
            printf("%d paid without enrolling\n", b);
            j++;
        } else {
            printf("%d is up to date\n", a);
            i++;
            j++;
        }
    }
    return 0;
}
```

The output is the same. Notice that the condition changed from `&&` to `||`: now the loop goes on while there is something left in **either** of the two. In return, no real key can be `INT_MAX`.

Both ways are correct. The second one is convenient when the processing of each case is long.

## Repeated keys: one account, several transactions

> We have the accounts of a bank, sorted by number and without repeats, and the transactions of the day, sorted by account number. An account can have **several** transactions, or none. Update the balances and report the transactions of accounts that do not exist.

If you advanced in both lists on a match, the second transaction of an account would be left without its account. The solution combines two schemes: for each account, a **control break** over its transactions.

```text
j ← 0
for each account
    while there are transactions left and their number < account number
        report transaction without account, advance j
    while there are transactions left and their number = account number
        update the balance, advance j
report the transactions that are left
```

```c
#include <stdio.h>

struct account {
    int number;
    int balance;
};

struct transaction {
    int number;
    int amount;
};

void apply(struct account accounts[], int n, const struct transaction trans[], int m) {
    int j = 0;

    for (int i = 0; i < n; i++) {
        while (j < m && trans[j].number < accounts[i].number) {
            printf("No account: %d ($%d)\n", trans[j].number, trans[j].amount);
            j++;
        }
        while (j < m && trans[j].number == accounts[i].number) {
            accounts[i].balance = accounts[i].balance + trans[j].amount;
            j++;
        }
    }
    while (j < m) {
        printf("No account: %d ($%d)\n", trans[j].number, trans[j].amount);
        j++;
    }
}

int main(void) {
    struct account accounts[] = {{10, 1000}, {20, 500}, {30, 0}};
    struct transaction trans[] = {{10, 200}, {10, -300}, {15, 50}, {30, 900}, {40, 70}};

    apply(accounts, 3, trans, 5);
    for (int i = 0; i < 3; i++) {
        printf("Account %d: $%d\n", accounts[i].number, accounts[i].balance);
    }
    return 0;
}
```

Output:

```text
No account: 15 ($50)
No account: 40 ($70)
Account 10: $900
Account 20: $500
Account 30: $900
```

Account 20 has no transactions: neither of the two inner loops advances and it keeps its balance. This problem, with files instead of arrays, is updating a master file. You will see it in `actualizacion-de-archivos-maestros`.

## The cost

With `n` enrolled students and `m` payments:

| Method | Comparisons | With 10,000 and 10,000 |
| --- | --- | --- |
| Search each enrolled student with linear search | up to `n * m` | up to 100,000,000 |
| Matching | at most about `n + m` passes | about 20,000 |

On each pass at least one index advances and none goes back: matching is `O(n + m)`. Merging costs the same and also needs an array of `n + m` slots for the result.

The condition is that both sequences are sorted **by the same key and in the same direction**.

## Common mistakes

- **Using it with unsorted sequences.** The algorithm finishes, but reports false things.
- **Advancing in both sequences when the keys are different.** Elements are skipped.
- **Forgetting the remainders.** The last elements of the longer sequence disappear.
- **Using `||` without a high key.** You read past the end of the array that has already finished.
- **Advancing in both on a match when there are repeats.** The following transactions seem to have no account.
- **Reserving too little room for the result.** Merging needs `n + m` positions.

## Summary

- Matching walks two sorted sequences with one index for each.
- Compare the pointed keys and advance in the **smaller** one; if they are equal, depending on the problem, in both.
- **Merging** always copies the smaller one and produces a sorted sequence.
- When a sequence runs out, you must process what is left of the other.
- A **high key** (`INT_MAX`) lets you handle the remainders in the same loop.
- With repeated keys in one sequence, a control break is added.
- Its cost is `O(n + m)`.

## Practice exercises

### Exercise 1: do the desk check

Merge `{1, 4, 6}` and `{2, 3, 4, 9, 11}` by hand. How many comparisons between elements does the algorithm make? Which elements are copied without comparing?

<details><summary>Show solution</summary>

Result: `1 2 3 4 4 6 9 11`.

| `a[i]` | `b[j]` | Copied |
| --- | --- | --- |
| 1 | 2 | 1 |
| 4 | 2 | 2 |
| 4 | 3 | 3 |
| 4 | 4 | 4 (from `a`) |
| 6 | 4 | 4 (from `b`) |
| 6 | 9 | 6 |

There are 6 comparisons. The 9 and the 11 are copied without comparing, because `a` has already ended.

</details>

### Exercise 2: elements in common

Write a function that receives two sorted arrays without repeats and shows the elements that are in **both** (the intersection). With `{1, 3, 5, 7, 9}` and `{3, 4, 5, 9, 10}` it must show `3 5 9`. Are the final loops needed?

<details><summary>Show solution</summary>

```c
#include <stdio.h>

void show_common(const int a[], int n, const int b[], int m) {
    int i = 0;
    int j = 0;

    while (i < n && j < m) {
        if (a[i] < b[j]) {
            i++;
        } else if (a[i] > b[j]) {
            j++;
        } else {
            printf("%d ", a[i]);
            i++;
            j++;
        }
    }
    printf("\n");
}

int main(void) {
    int a[] = {1, 3, 5, 7, 9};
    int b[] = {3, 4, 5, 9, 10};

    show_common(a, 5, b, 5);
    return 0;
}
```

Output:

```text
3 5 9 
```

They are not needed: when one sequence ends, what is left in the other cannot be in both.

</details>

### Exercise 3: union without repeats

Build a sorted array with the elements that are in `a`, in `b` or in both, **only once** each. Both arrays are sorted and have no repeats. The function returns how many elements there are.

<details><summary>Show solution</summary>

```c
#include <stdio.h>

int unite(const int a[], int n, const int b[], int m, int c[]) {
    int i = 0;
    int j = 0;
    int k = 0;

    while (i < n && j < m) {
        if (a[i] < b[j]) {
            c[k] = a[i];
            i++;
        } else if (a[i] > b[j]) {
            c[k] = b[j];
            j++;
        } else {
            c[k] = a[i];     /* it is in both: copied once */
            i++;
            j++;
        }
        k++;
    }
    while (i < n) {
        c[k] = a[i];
        i++;
        k++;
    }
    while (j < m) {
        c[k] = b[j];
        j++;
        k++;
    }
    return k;
}

int main(void) {
    int a[] = {1, 4, 6, 8};
    int b[] = {4, 5, 8, 9, 12};
    int c[9];

    int total = unite(a, 4, b, 5, c);
    for (int k = 0; k < total; k++) {
        printf("%d ", c[k]);
    }
    printf("(%d elements)\n", total);
    return 0;
}
```

Output:

```text
1 4 5 6 8 9 12 (7 elements)
```

`c` has room for 9 because, in the worst case, there is no element in common.

</details>

### Exercise 4: find the error

This fragment should show the IDs that are in `a` and not in `b`. Try it by hand with `a = {1, 2, 3}` and `b = {2}`.

```c
int i = 0;
int j = 0;
while (i < n && j < m) {
    if (a[i] < b[j]) {
        printf("%d\n", a[i]);
        i++;
    } else if (a[i] == b[j]) {
        i++;
        j++;
    } else {
        j++;
    }
}
```

<details><summary>Show solution</summary>

It shows only `1`. After matching the 2, `b` ends and the loop finishes without looking at the 3, which is also only in `a`. The remainder is not processed:

```c
while (i < n) {
    printf("%d\n", a[i]);
    i++;
}
```

The remainder of `b` is not needed, because the statement does not ask about it.

</details>
