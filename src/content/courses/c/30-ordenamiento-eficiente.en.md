---
title: 'Efficient Sorting'
course: 'c'
slug: 'ordenamiento-eficiente'
description: 'Sort with divide and conquer: recursion over arrays, merge sort built on merging, quicksort with partitioning and why O(n log n) changes what is possible.'
order: 30
lang: 'en'
published: true
---

Bubble, selection and insertion sort are comfortable with a hundred elements. With a million, their `n * n / 2` comparisons are **five hundred billion**. There are algorithms that solve the same problem with about twenty million.

The difference is not a better computer but an idea you already know: **divide and conquer**. This lesson applies it to arrays with recursion.

## Objectives

- Write recursive functions that work on a range of an array.
- Explain the merge sort strategy and implement it with a merge.
- Explain the quicksort partition and follow it by hand.
- Justify where `O(n log n)` comes from.
- Recognize the worst case of quicksort and how to make it unlikely.
- Choose a method according to memory, stability and data.

**Prerequisites:** [Recursion](/en/courses/c/recursividad), [Sorting arrays](/en/courses/c/ordenacion-de-arreglos), [Searching in arrays](/en/courses/c/busqueda-en-arreglos) (complexity) and [Matching and merging](/en/courses/c/apareo-y-mezcla).

## Recursion over an array

In [Recursion](/en/courses/c/recursividad), each call received a smaller number. With an array, each call receives a smaller **range**. The array is always the same one; what changes are the limits.

A range is described by two indices, `from` and `to`. In this lesson `to` is **not** included: the range `[from, to)` has `to - from` elements, and the whole array is `[0, n)`.

```c
#include <stdio.h>

/* adds the elements of the range [from, to) */
int sum(const int v[], int from, int to) {
    if (to - from == 0) {
        return 0;                            /* base case: empty range */
    }
    if (to - from == 1) {
        return v[from];                      /* base case: one element */
    }
    int mid = from + (to - from) / 2;
    return sum(v, from, mid) + sum(v, mid, to);
}

int main(void) {
    int v[] = {4, 1, 7, 2, 6};
    printf("%d\n", sum(v, 0, 5));
    return 0;
}
```

Output:

```text
20
```

For adding, splitting in half brings no advantage: a loop does the same with less work. But the shape of the function is the one you need for sorting:

1. **Base case:** a range of 0 or 1 elements is already solved.
2. **Divide** the range in two.
3. **Solve** each part with the same function.
4. **Combine** the results.

## Merge sort: sorting by merging

What is easy about an array whose two halves are sorted? It is finished with a **merge**, and a merge costs a single pass. And how are the halves sorted? With the same method.

```text
sort(v, from, to)
    if the range has fewer than 2 elements
        finish
    mid ← the middle
    sort(v, from, mid)
    sort(v, mid, to)
    merge the two halves
```

With `{5, 2, 8, 1}`:

```text
divide:    5 2 8 1
           5 2 | 8 1
           5 | 2 | 8 | 1

merge:     2 5 | 1 8
           1 2 5 8
```

All the ordering happens **on the way back**: dividing compares and moves nothing. When the ranges get down to one element they are already sorted, and each merge joins two sorted ranges into a bigger one.

The merge cannot be done on the same array without overwriting data. An **auxiliary array** is used and then the result is copied back.

```c
#include <stdio.h>

#define N 8

/* merges the sorted ranges [from, mid) and [mid, to) */
void merge(int v[], int aux[], int from, int mid, int to) {
    int i = from;
    int j = mid;

    for (int k = from; k < to; k++) {
        if (j >= to || (i < mid && v[i] <= v[j])) {
            aux[k] = v[i];
            i++;
        } else {
            aux[k] = v[j];
            j++;
        }
    }
    for (int k = from; k < to; k++) {
        v[k] = aux[k];
    }
}

/* sorts the range [from, to); aux is at least as big as v */
void merge_sort(int v[], int aux[], int from, int to) {
    if (to - from < 2) {
        return;
    }
    int mid = from + (to - from) / 2;
    merge_sort(v, aux, from, mid);
    merge_sort(v, aux, mid, to);
    merge(v, aux, from, mid, to);
}

int main(void) {
    int v[N] = {5, 2, 8, 1, 9, 3, 7, 4};
    int aux[N];

    merge_sort(v, aux, 0, N);
    for (int i = 0; i < N; i++) {
        printf("%d ", v[i]);
    }
    printf("\n");
    return 0;
}
```

Output:

```text
1 2 3 4 5 7 8 9 
```

`merge` is the function from [Matching and merging](/en/courses/c/apareo-y-mezcla) with two changes. The two arrays are now neighboring ranges of a single one, and the condition for the leftovers is inside the loop: the left one comes out if the right side ran out, or if both still have elements and the left one is not greater.

The `<=` keeps the order of equal elements: merge sort is **stable**.

## Where O(n log n) comes from

Draw the calls as levels:

| Level | Ranges | Elements merged |
| --- | --- | --- |
| 1 | 1 of 8 | 8 |
| 2 | 2 of 4 | 8 |
| 3 | 4 of 2 | 8 |

At each level **all** the elements are merged once: `n` steps. The number of levels is the number of times `n` can be divided by 2 until reaching 1: the `log n` of binary search. In total, `n * log n`.

| `n` | `n²` | `n log n` (approx.) |
| --- | --- | --- |
| 100 | 10,000 | 700 |
| 10,000 | 100,000,000 | 130,000 |
| 1,000,000 | 1,000,000,000,000 | 20,000,000 |

With a hundred elements the difference is barely noticeable. With a million, it is the difference between less than a second and several minutes or even hours.

Merge sort does the same with any input: `O(n log n)` in the best, average and worst case. Its price is the auxiliary array, `O(n)` of memory.

## Quicksort: sorting by partitioning

Quicksort also divides, but it does the work **before** the calls, not after.

**Idea:** choose an element, the **pivot**. Distribute the others: the smaller ones to the left, the rest to the right. The pivot is now in its **final place**. What remains is to sort each side, with the same method. There is nothing to combine.

```text
sort(v, from, to)
    if the range has fewer than 2 elements
        finish
    p ← partition(v, from, to)     (the pivot ends up at p)
    sort(v, from, p)
    sort(v, p + 1, to)
```

### The partition

The last element is taken as the pivot. An index `limit` marks where the zone of smaller elements ends, and another one walks the range. Every time a smaller element shows up, it is swapped with the one at `limit` and the zone grows.

With `{5, 2, 8, 1, 9, 4}`, the pivot is 4:

| `i` | `v[i]` | Smaller than 4? | Array | `limit` |
| --- | --- | --- | --- | --- |
| 0 | 5 | no | 5 2 8 1 9 4 | 0 |
| 1 | 2 | yes: swapped with the 5 | 2 5 8 1 9 4 | 1 |
| 2 | 8 | no | 2 5 8 1 9 4 | 1 |
| 3 | 1 | yes: swapped with the 5 | 2 1 8 5 9 4 | 2 |
| 4 | 9 | no | 2 1 8 5 9 4 | 2 |
| end | | the pivot is taken to `limit` | 2 1 **4** 5 9 8 | 2 |

The 4 is at position 2 and does not move again. On its left are the 2 and the 1; on its right, the 5, the 9 and the 8.

```c
#include <stdio.h>

void swap(int v[], int i, int j) {
    int aux = v[i];
    v[i] = v[j];
    v[j] = aux;
}

/* partitions [from, to) around the pivot and returns its final position */
int partition(int v[], int from, int to) {
    int mid = from + (to - from) / 2;
    swap(v, mid, to - 1);                     /* pivot: the middle one, moved to the end */

    int pivot = v[to - 1];
    int limit = from;                         /* [from, limit) are smaller */
    for (int i = from; i < to - 1; i++) {
        if (v[i] < pivot) {
            swap(v, i, limit);
            limit++;
        }
    }
    swap(v, limit, to - 1);
    return limit;
}

void quicksort(int v[], int from, int to) {
    if (to - from < 2) {
        return;
    }
    int p = partition(v, from, to);
    quicksort(v, from, p);
    quicksort(v, p + 1, to);
}

int main(void) {
    int v[] = {5, 2, 8, 1, 9, 3, 7, 4};
    int n = sizeof v / sizeof v[0];

    quicksort(v, 0, n);
    for (int i = 0; i < n; i++) {
        printf("%d ", v[i]);
    }
    printf("\n");
    return 0;
}
```

Output:

```text
1 2 3 4 5 7 8 9 
```

The calls exclude `p`. This is essential: if one of them included the pivot, a range might never shrink and the recursion would be infinite.

### The worst case

If the pivot lands near the middle, the ranges are split in half and the cost is `O(n log n)`. If it always turns out to be the smallest or the largest, one side is left empty and the other loses a single element. There are `n` levels instead of `log n`, and the cost is `O(n²)`.

With the **last** element as the pivot, that happens precisely with an **already sorted** array, which is very common. That is why the program takes the **middle** one and moves it to the end before partitioning. The worst case still exists, for example with all elements equal, but it no longer shows up with sorted data.

## Which one should you use?

| | Insertion | Merge sort | Quicksort |
| --- | --- | --- | --- |
| Best case | `O(n)` | `O(n log n)` | `O(n log n)` |
| Average | `O(n²)` | `O(n log n)` | `O(n log n)` |
| Worst case | `O(n²)` | `O(n log n)` | `O(n²)` |
| Extra memory | `O(1)` | `O(n)` | the stack: `O(log n)` on average |
| Stable | yes | yes | no |

- **Few elements or almost sorted:** insertion.
- **Stability or a guaranteed time needed:** merge sort.
- **General use in memory:** quicksort is usually the fastest in practice, because it works on the same array.

Many libraries combine the methods: they divide like merge sort or quicksort and, when the range is small, they finish with insertion.

The C standard library offers `qsort`, which sorts any type of data. You will see it in [The standard library and error handling](/en/courses/c/biblioteca-estandar-y-errores). In a real program you will use that function; here the goal is to understand what is behind it.

## Common mistakes

- **Forgetting the one-element base case.** The recursion never ends.
- **Mixing conventions.** If `to` is not included, the initial call is `(v, 0, n)`, not `(v, 0, n - 1)`.
- **Including the pivot in one of the calls.** It may never end.
- **Computing the middle with `(from + to) / 2`.** With very large indices, the sum can overflow.
- **Not copying the auxiliary array back** in merge sort. The original array does not change.
- **Using quicksort when the order of equal elements matters.** It is not stable.

## Summary

- A recursive function over an array receives the limits of the range it is responsible for.
- **Merge sort** splits in half, sorts each half and merges. The work is done on the way back.
- **Quicksort** partitions around a pivot, which stays in its place, and sorts each side. The work is done before the calls.
- `O(n log n)` is `log n` levels with `n` steps in each one.
- Merge sort is stable and has guaranteed time, but needs extra memory. Quicksort does not need it, but its worst case is `O(n²)`.

## Practice exercises

### Exercise 1: recursive maximum

Write `int maximum(const int v[], int from, int to)` with divide and conquer, for a range with at least one element. How many comparisons does it make with 8 elements? Is it better than a loop?

<details><summary>Show solution</summary>

```c
#include <stdio.h>

int maximum(const int v[], int from, int to) {
    if (to - from == 1) {
        return v[from];
    }
    int mid = from + (to - from) / 2;
    int left = maximum(v, from, mid);
    int right = maximum(v, mid, to);
    return left > right ? left : right;
}

int main(void) {
    int v[] = {3, 9, 2, 11, 5, 8, 1, 7};
    printf("%d\n", maximum(v, 0, 8));
    return 0;
}
```

Output:

```text
11
```

It makes 7 comparisons, one for each combination, just like a loop. It is not better: it adds the cost of the calls. Divide and conquer helps when combining the parts saves work, as in sorting.

</details>

### Exercise 2: follow the merges

Write the ranges merge sort produces with `{6, 3, 5, 1}` and the result of each merge. How many comparisons between elements does it make?

<details><summary>Show solution</summary>

- It divides into `6 3` and `5 1`, and then into one-element ranges.
- Merge `6` and `3`: `3 6` (1 comparison).
- Merge `5` and `1`: `1 5` (1 comparison).
- Merge `3 6` and `1 5`: it compares 3 with 1, 3 with 5, 6 with 5, and copies the 6 (3 comparisons). Result: `1 3 5 6`.

In total, 5 comparisons. Selection sort would make 6.

</details>

### Exercise 3: follow a partition

Apply the lesson's partition, taking the last element as the pivot, to `{7, 3, 9, 2, 6}`. How does the array end up and at which position is the pivot?

<details><summary>Show solution</summary>

| `i` | `v[i]` | Array | `limit` |
| --- | --- | --- | --- |
| 0 | 7 | 7 3 9 2 6 | 0 |
| 1 | 3 | 3 7 9 2 6 | 1 |
| 2 | 9 | 3 7 9 2 6 | 1 |
| 3 | 2 | 3 2 9 7 6 | 2 |
| end | | 3 2 **6** 7 9 | 2 |

The 6 ends up at position 2, which is the one it has in the sorted array.

</details>

### Exercise 4: combine two methods

Modify merge sort so that ranges with fewer than 16 elements are sorted by insertion. Test it with 50 numbers generated with `v[i] = (i * 37) % 50` and check that the result is sorted.

<details><summary>Show solution</summary>

```c
#include <stdbool.h>
#include <stdio.h>

#define N 50
#define CUTOFF 16

void insertion_sort(int v[], int from, int to) {
    for (int i = from + 1; i < to; i++) {
        int current = v[i];
        int j = i - 1;
        while (j >= from && v[j] > current) {
            v[j + 1] = v[j];
            j--;
        }
        v[j + 1] = current;
    }
}

void merge(int v[], int aux[], int from, int mid, int to) {
    int i = from;
    int j = mid;
    for (int k = from; k < to; k++) {
        if (j >= to || (i < mid && v[i] <= v[j])) {
            aux[k] = v[i];
            i++;
        } else {
            aux[k] = v[j];
            j++;
        }
    }
    for (int k = from; k < to; k++) {
        v[k] = aux[k];
    }
}

void sort(int v[], int aux[], int from, int to) {
    if (to - from < CUTOFF) {
        insertion_sort(v, from, to);
        return;
    }
    int mid = from + (to - from) / 2;
    sort(v, aux, from, mid);
    sort(v, aux, mid, to);
    merge(v, aux, from, mid, to);
}

int main(void) {
    int v[N];
    int aux[N];
    for (int i = 0; i < N; i++) {
        v[i] = (i * 37) % 50;
    }
    sort(v, aux, 0, N);

    bool sorted = true;
    for (int i = 1; i < N; i++) {
        if (v[i - 1] > v[i]) {
            sorted = false;
        }
    }
    printf("%s: %d ... %d\n", sorted ? "sorted" : "not sorted", v[0], v[N - 1]);
    return 0;
}
```

Output:

```text
sorted: 0 ... 49
```

The insertion function respects the limits of the range: it compares `j >= from` and not `j >= 0`. The base case now solves the range instead of doing nothing.

</details>
