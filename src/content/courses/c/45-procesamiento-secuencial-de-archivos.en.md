---
title: 'Sequential File Processing'
course: 'c'
slug: 'procesamiento-secuencial-de-archivos'
description: 'Process files larger than memory by reading one record at a time: reading ahead, filters, control break and merging sorted files.'
order: 45
lang: 'en'
published: true
---

An array has to fit in memory. A file does not: it can have millions of records and still be processed with a few variables, if it is read **one record at a time**.

This lesson brings no new library functions. It brings the algorithms you already know (traversing a sequence, control break, merging) applied to files. A large part of data processing problems are solved with them.

## Objectives

- Traverse a file of records with the **read-ahead** scheme.
- Separate reading from the algorithm with a function that reports whether there is a record.
- Filter a file and generate another one.
- Apply a control break to a file.
- Merge two sorted files into a new one.
- Tell the end of the file apart from a read error.

**Prerequisites:** `archivos` (`fopen`, `fread`, `fwrite`, `ferror`), `corte-de-control` and `apareo-y-mezcla`.

## A file is a sequence

A sequential file is like the input you read with `getchar`: the data goes by one item at a time, in order, and you do not know how many there are until they run out. In an array you can look at `v[i]` as many times as you want. In a file, each read **consumes** the record and moves forward.

| | Array | Sequential file |
| --- | --- | --- |
| Where it lives | in memory | on disk |
| Count | known (`n`) | discovered on reaching the end |
| Current element | `v[i]` | the last record read, stored in a variable |
| Advance | `i++` | read again |
| Any data left? | `i < n` | did the last read succeed? |

This table is all the translation you need to turn an array algorithm into a file algorithm.

## Reading ahead

The scheme is the same one you used with characters:

```text
more ← read(file, record)
while more
    process record
    more ← read(file, record)
```

You read **before** entering the loop and again **at the end** of each pass. That way, when the condition is checked, you already know whether there is a record to process.

In C it pays to write a function that reads one record and returns whether it got it:

```c
bool read_sale(FILE *file, struct sale *s) {
    return fread(s, sizeof *s, 1, file) == 1;
}
```

With it, the algorithm does not know whether the data is binary or text. If the format changes tomorrow, only this function changes.

> **Classic mistake:** `while (!feof(file))` does not work as a condition. `feof` becomes true only **after** a failed read, so the last record would be processed twice. Always ask whether the read succeeded.

## Filtering: one input file and one output file

> From `sales.dat`, generate `large.dat` with the sales of 500 or more.

Each record has to be processed and, if it meets the condition, written to another file. The original is not touched.

```c
#include <stdio.h>
#include <stdlib.h>

struct sale {
    int branch;
    int amount;
};

bool read_sale(FILE *file, struct sale *s) {
    return fread(s, sizeof *s, 1, file) == 1;
}

/* creates the sample file */
bool create(const char *path, const struct sale s[], size_t n) {
    FILE *file = fopen(path, "wb");
    if (file == NULL) {
        perror(path);
        return false;
    }
    bool ok = fwrite(s, sizeof s[0], n, file) == n;
    return fclose(file) == 0 && ok;
}

/* copies the sales of minimum or more into target; returns how many, or -1 on error */
int filter(const char *source, const char *target, int minimum) {
    FILE *input = fopen(source, "rb");
    if (input == NULL) {
        perror(source);
        return -1;
    }
    FILE *output = fopen(target, "wb");
    if (output == NULL) {
        perror(target);
        fclose(input);
        return -1;
    }

    int copied = 0;
    bool ok = true;
    struct sale s;
    bool more = read_sale(input, &s);
    while (more && ok) {
        if (s.amount >= minimum) {
            ok = fwrite(&s, sizeof s, 1, output) == 1;
            copied++;
        }
        more = read_sale(input, &s);
    }

    if (ferror(input)) {
        ok = false;
    }
    fclose(input);
    if (fclose(output) == EOF) {
        ok = false;
    }
    return ok ? copied : -1;
}

int main(void) {
    struct sale sales[] = {{1, 500}, {1, 200}, {1, 300}, {2, 700}, {3, 100}, {3, 650}};

    if (!create("sales.dat", sales, 6)) {
        return EXIT_FAILURE;
    }
    int copied = filter("sales.dat", "large.dat", 500);
    if (copied < 0) {
        fprintf(stderr, "Could not filter\n");
        return EXIT_FAILURE;
    }
    printf("Sales copied: %d\n", copied);
    return EXIT_SUCCESS;
}
```

Output:

```text
Sales copied: 3
```

There is **a single** sale in memory at a time. The program would use the same with six records as with six million.

When the loop ends, `ferror` tells apart the two possible reasons: the end was reached, which is normal, or the disk failed. If you do not check it, a half-read file looks like a short file.

## Control break over a file

> `sales.dat` is sorted by branch. Show the total of each one and the grand total.

Take the scheme from `corte-de-control` and apply the translation table: `i < n` becomes `more`, `sales[i]` becomes `s` and `i++` becomes another read.

```text
more ← read(file, s)
while more
    current ← s.branch
    subtotal ← 0
    while more and s.branch = current
        subtotal ← subtotal + s.amount
        more ← read(file, s)
    show current, subtotal
```

```c
#include <stdio.h>
#include <stdlib.h>

struct sale {
    int branch;
    int amount;
};

bool read_sale(FILE *file, struct sale *s) {
    return fread(s, sizeof *s, 1, file) == 1;
}

bool create(const char *path, const struct sale s[], size_t n) {
    FILE *file = fopen(path, "wb");
    if (file == NULL) {
        perror(path);
        return false;
    }
    bool ok = fwrite(s, sizeof s[0], n, file) == n;
    return fclose(file) == 0 && ok;
}

int main(void) {
    struct sale sales[] = {{1, 500}, {1, 200}, {1, 300}, {2, 700}, {3, 100}, {3, 650}};
    if (!create("sales.dat", sales, 6)) {
        return EXIT_FAILURE;
    }

    FILE *file = fopen("sales.dat", "rb");
    if (file == NULL) {
        perror("sales.dat");
        return EXIT_FAILURE;
    }

    int total = 0;
    struct sale s;
    bool more = read_sale(file, &s);
    while (more) {
        int current = s.branch;
        int subtotal = 0;
        while (more && s.branch == current) {
            subtotal += s.amount;
            more = read_sale(file, &s);
        }
        printf("Branch %d: $%d\n", current, subtotal);
        total += subtotal;
    }

    int status = EXIT_SUCCESS;
    if (ferror(file)) {
        fprintf(stderr, "sales.dat: read error\n");
        status = EXIT_FAILURE;
    } else {
        printf("Total: $%d\n", total);
    }
    fclose(file);
    return status;
}
```

Output:

```text
Branch 1: $1000
Branch 2: $700
Branch 3: $750
Total: $2450
```

When the inner loop stops, `s` already holds the **first sale of the next branch**. It is not lost, because the outer loop uses it to open the new group. That is why you do not read again before starting a group.

## Merging two sorted files

> Each branch sends its sales in a file sorted by date. Join two of them into a single one, also sorted.

Merging needs **one record from each file** in memory and a `more` variable for each one.

```c
#include <stdio.h>
#include <stdlib.h>

struct sale {
    int date;       /* YYYYMMDD: numeric order is calendar order */
    int amount;
};

bool read_sale(FILE *file, struct sale *s) {
    return fread(s, sizeof *s, 1, file) == 1;
}

bool create(const char *path, const struct sale s[], size_t n) {
    FILE *file = fopen(path, "wb");
    if (file == NULL) {
        perror(path);
        return false;
    }
    bool ok = fwrite(s, sizeof s[0], n, file) == n;
    return fclose(file) == 0 && ok;
}

/* merges a and b, sorted by date, into output; returns false on error */
bool merge(FILE *a, FILE *b, FILE *output) {
    struct sale sa;
    struct sale sb;
    bool more_a = read_sale(a, &sa);
    bool more_b = read_sale(b, &sb);

    while (more_a || more_b) {
        /* a's record goes out if b ran out or if a's is not later */
        if (!more_b || (more_a && sa.date <= sb.date)) {
            if (fwrite(&sa, sizeof sa, 1, output) != 1) {
                return false;
            }
            more_a = read_sale(a, &sa);
        } else {
            if (fwrite(&sb, sizeof sb, 1, output) != 1) {
                return false;
            }
            more_b = read_sale(b, &sb);
        }
    }
    return !ferror(a) && !ferror(b);
}

int main(void) {
    struct sale north[] = {{20260301, 100}, {20260304, 250}, {20260309, 80}};
    struct sale south[] = {{20260302, 300}, {20260304, 120}};
    if (!create("north.dat", north, 3) || !create("south.dat", south, 2)) {
        return EXIT_FAILURE;
    }

    bool ok = false;
    FILE *a = fopen("north.dat", "rb");
    FILE *b = fopen("south.dat", "rb");
    FILE *all = fopen("all.dat", "w+b");
    if (a != NULL && b != NULL && all != NULL) {
        ok = merge(a, b, all);
        rewind(all);                        /* go back to the start to read */
        struct sale s;
        while (ok && read_sale(all, &s)) {
            printf("%d  $%d\n", s.date, s.amount);
        }
    }

    if (a != NULL) { fclose(a); }
    if (b != NULL) { fclose(b); }
    if (all != NULL && fclose(all) == EOF) { ok = false; }
    if (!ok) {
        fprintf(stderr, "Could not merge\n");
        return EXIT_FAILURE;
    }
    return EXIT_SUCCESS;
}
```

Output:

```text
20260301  $100
20260302  $300
20260304  $250
20260304  $120
20260309  $80
```

The condition `!more_b || (more_a && sa.date <= sb.date)` replaces the final loops: when one file ends, the record from the other one always goes out. The order protects the comparison, because `sa` or `sb` are never looked at unless they hold a valid record.

`rewind` goes back to the start of the file. It is needed when switching from writing to reading on the same `FILE *`.

## The cost

- **Time:** each record is read once. Filtering or breaking is `O(n)`, and merging is `O(n + m)`.
- **Memory:** one or two records, `O(1)`, no matter the size of the files.

The disk is thousands of times slower than memory. That is why with files what matters most is **how many times they are traversed**. Searching for each record of one file in another, going back to the start every time, can take hours; matching traverses each one only once.

## Common mistakes

- **Using `while (!feof(file))`.** The last record is processed twice.
- **Reading at the start of the inner loop of a break.** The first record of each group is lost.
- **Using the record when `more` is false.** It holds the previous data or garbage.
- **Opening the output with the same name as the input.** `"wb"` erases the content before reading it.
- **Not checking `ferror` at the end.** An interrupted read looks like a short file.
- **Not checking `fclose` on the output.** The last records may not have been saved.

## Summary

- A sequential file is processed with one record in memory for each open file.
- **Read ahead:** read before the loop and at the end of each pass.
- A function that returns whether it could read separates the algorithm from the format.
- Array algorithms are translated by changing `i < n` to `more`, `v[i]` to the record and `i++` to another read.
- Control break and merging work the same way, with the same ordering conditions.
- At the end, check `ferror` on the input and `fclose` on the output.

## Practice exercises

### Exercise 1: how many times?

A file has 3 records with the values 10, 20 and 30. What does this fragment add up? Why?

```c
int sum = 0;
int x = 0;
while (!feof(file)) {
    fread(&x, sizeof x, 1, file);
    sum += x;
}
```

<details><summary>Show solution</summary>

It adds 90 instead of 60. After reading 30, `feof` is still false. The loop makes one more pass, `fread` fails without modifying `x`, and 30 is added again.

The correct version asks about the read:

```c
while (fread(&x, sizeof x, 1, file) == 1) {
    sum += x;
}
```

</details>

### Exercise 2: from text to summary

`grades.txt` has on each line a subject (integer) and a grade, sorted by subject. Show the average of each subject. Write the reading in a separate function. The program creates the file with `1 8`, `1 6`, `2 10`, `3 4` and `3 7`.

<details><summary>Show solution</summary>

```c
#include <stdio.h>
#include <stdlib.h>

struct grade {
    int subject;
    int value;
};

bool read_grade(FILE *file, struct grade *g) {
    return fscanf(file, "%d %d", &g->subject, &g->value) == 2;
}

int main(void) {
    FILE *file = fopen("grades.txt", "w+");
    if (file == NULL) {
        perror("grades.txt");
        return EXIT_FAILURE;
    }
    fputs("1 8\n1 6\n2 10\n3 4\n3 7\n", file);
    rewind(file);

    struct grade g;
    bool more = read_grade(file, &g);
    while (more) {
        int current = g.subject;
        int sum = 0;
        int count = 0;
        while (more && g.subject == current) {
            sum += g.value;
            count++;
            more = read_grade(file, &g);
        }
        printf("Subject %d: %.2f\n", current, (double)sum / count);
    }

    fclose(file);
    return EXIT_SUCCESS;
}
```

Output:

```text
Subject 1: 7.00
Subject 2: 10.00
Subject 3: 5.50
```

It is the same control break. The file being text only affects `read_grade`.

</details>

### Exercise 3: check the order

The break and the merge require sorted files. Write `bool is_sorted(FILE *file)`, which traverses a binary file of `int` and returns whether its values never decrease. How many values do you need in memory?

<details><summary>Show solution</summary>

```c
#include <stdio.h>
#include <stdlib.h>

bool is_sorted(FILE *file) {
    int previous;
    int current;
    if (fread(&previous, sizeof previous, 1, file) != 1) {
        return true;                 /* an empty file is sorted */
    }
    while (fread(&current, sizeof current, 1, file) == 1) {
        if (current < previous) {
            return false;
        }
        previous = current;
    }
    return true;
}

int main(void) {
    int data[] = {3, 5, 5, 9, 7};
    FILE *file = fopen("data.dat", "w+b");
    if (file == NULL || fwrite(data, sizeof data[0], 5, file) != 5) {
        perror("data.dat");
        return EXIT_FAILURE;
    }
    rewind(file);
    printf("%s\n", is_sorted(file) ? "sorted" : "not sorted");
    fclose(file);
    return EXIT_SUCCESS;
}
```

Output:

```text
not sorted
```

Two are needed: the previous one and the current one.

</details>

### Exercise 4: the missing group

A classmate wrote this control break. With branches 1, 1, 2, 2, 3 it shows wrong amounts. Find the error.

```c
struct sale s;
while (read_sale(file, &s)) {
    int current = s.branch;
    int subtotal = 0;
    bool more = true;
    while (more && s.branch == current) {
        subtotal += s.amount;
        more = read_sale(file, &s);
    }
    printf("%d: %d\n", current, subtotal);
}
```

<details><summary>Show solution</summary>

The condition of the outer loop **reads** another sale. When branch 1 closes, `s` already had the first sale of branch 2, and that read replaces it with the second one: the first is lost. With a single record in branch 3, that group simply disappears.

The read-ahead goes once before the outer loop, and the condition of both loops uses the same `more` variable.

</details>
