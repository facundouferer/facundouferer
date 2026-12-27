---
title: 'Updating Master Files'
course: 'c'
slug: 'actualizacion-de-archivos-maestros'
description: 'Update a master file with a transaction file: additions, deletions and modifications, invalid transactions, safe file replacement and in-place modification.'
order: 46
lang: 'en'
published: true
---

A bank does not rewrite its list of accounts by hand. During the day it collects the movements in a file and, at closing time, a program applies all of them together to the accounts file.

That process is called **updating a master file**. It brings together almost everything you saw in the latest algorithms lessons: matching decides which transaction belongs to each record, and control breaks group the transactions of the same key.

## Objectives

- Distinguish a **master** file from a **transaction** file.
- Apply additions, deletions and modifications with a matching process.
- Detect and report invalid transactions.
- Apply several transactions to the same record.
- Replace the master without putting the data at risk.
- Modify a record in place with `fseek`.

**Prerequisites:** [Sequential file processing](/en/courses/c/procesamiento-secuencial-de-archivos), [Matching and merging](/en/courses/c/apareo-y-mezcla) and [Files](/en/courses/c/archivos) (`fseek`).

## Master and transactions

- The **master** file stores the current state: one record for each account, product or student, with a key that is never repeated.
- The **transaction** file stores what happened since the last update. A key may appear several times, or not at all.

Every transaction is of one of these types:

| Code | Transaction | The key in the master | Otherwise |
| --- | --- | --- | --- |
| `A` | **Add**: insert a record | must not exist | error: duplicate addition |
| `D` | **Delete**: remove a record | must exist | error: nothing to delete |
| `M` | **Modify**: change data | must exist | error: nothing to modify |

Both files are sorted by key. The transactions of the same key appear in the order in which they happened.

## The strategy: write a new master

In a sequential file you cannot insert a record in the middle or remove one. That is why the update **does not modify** the master: it reads the old one and the transactions, and writes a **new** master.

Take this example:

| Master | Transactions |
| --- | --- |
| 10 Yerba, 40 | 10 M −5 |
| 20 Sugar, 25 | 15 A Tea, 30 |
| 30 Coffee, 12 | 15 M +10 |
| 40 Flour, 60 | 30 D |
| | 50 M +1 |

The central idea is to ask, for **each key**, which record must remain at the end:

```text
read m from the master, read t from the transactions
while there are master records or transactions left
    key ← the smaller of the keys of m and t
    if m has that key
        current ← m, exists ← true, read another m
    else
        exists ← false
    while there are transactions left and t.key = key
        apply t to current and exists
        read another t
    if exists
        write current to the new master
```

The variable `exists` says whether the record is present **at this moment**. A deletion sets it to false and an addition sets it to true. Once the transactions of that key are used up, the record is written only if it exists.

With this scheme, the hard cases solve themselves. A key with an addition followed by a modification, such as 15, works. A key with a deletion followed by an addition works too.

Desk check:

| `key` | In the master? | Transactions | Result |
| --- | --- | --- | --- |
| 10 | yes | M −5 | Yerba, 35 is written |
| 15 | no | A Tea 30, M +10 | Tea, 40 is written |
| 20 | yes | none | Sugar, 25 is written |
| 30 | yes | D | not written |
| 40 | yes | none | Flour, 60 is written |
| 50 | no | M +1 | error, not written |

## The program

When a file ends, we use the **high key** from [Matching and merging](/en/courses/c/apareo-y-mezcla): the reading function puts `INT_MAX` in the code. This way the smaller of the two keys is always valid, and the process ends when both are high.

```c
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

enum { HIGH_KEY = INT_MAX };

struct product {
    int code;
    char name[16];
    int stock;
};

struct transaction {
    int code;
    char type;          /* 'A' add, 'D' delete, 'M' modify */
    char name[16];      /* only in additions */
    int quantity;       /* initial stock in an addition, change in a modification */
};

void read_product(FILE *file, struct product *p) {
    if (fread(p, sizeof *p, 1, file) != 1) {
        p->code = HIGH_KEY;
    }
}

void read_transaction(FILE *file, struct transaction *t) {
    if (fread(t, sizeof *t, 1, file) != 1) {
        t->code = HIGH_KEY;
    }
}

/* applies a transaction to the current record; *exists says whether the record is present */
void apply(const struct transaction *t, struct product *current, bool *exists) {
    if (t->type == 'A' && !*exists) {
        current->code = t->code;
        snprintf(current->name, sizeof current->name, "%s", t->name);
        current->stock = t->quantity;
        *exists = true;
    } else if (t->type == 'D' && *exists) {
        *exists = false;
    } else if (t->type == 'M' && *exists) {
        current->stock += t->quantity;
    } else {
        printf("Invalid transaction: %c %d\n", t->type, t->code);
    }
}

bool update(FILE *master, FILE *transactions, FILE *updated) {
    struct product m;
    struct transaction t;
    read_product(master, &m);
    read_transaction(transactions, &t);

    while (m.code != HIGH_KEY || t.code != HIGH_KEY) {
        int key = m.code < t.code ? m.code : t.code;
        struct product current = {0};
        bool exists = false;

        if (m.code == key) {
            current = m;
            exists = true;
            read_product(master, &m);
        }
        while (t.code == key) {
            apply(&t, &current, &exists);
            read_transaction(transactions, &t);
        }
        if (exists && fwrite(&current, sizeof current, 1, updated) != 1) {
            return false;
        }
    }
    return !ferror(master) && !ferror(transactions);
}

bool create(const char *path, const void *data, size_t size, size_t n) {
    FILE *file = fopen(path, "wb");
    if (file == NULL) {
        perror(path);
        return false;
    }
    bool ok = fwrite(data, size, n, file) == n;
    return fclose(file) == 0 && ok;
}

int main(void) {
    struct product products[] = {
        {10, "Yerba", 40}, {20, "Sugar", 25}, {30, "Coffee", 12}, {40, "Flour", 60},
    };
    struct transaction changes[] = {
        {10, 'M', "", -5}, {15, 'A', "Tea", 30}, {15, 'M', "", 10},
        {30, 'D', "", 0}, {50, 'M', "", 1},
    };
    if (!create("products.dat", products, sizeof products[0], 4)
        || !create("transactions.dat", changes, sizeof changes[0], 5)) {
        return EXIT_FAILURE;
    }

    bool ok = false;
    FILE *master = fopen("products.dat", "rb");
    FILE *transactions = fopen("transactions.dat", "rb");
    FILE *updated = fopen("products.new", "w+b");
    if (master != NULL && transactions != NULL && updated != NULL) {
        ok = update(master, transactions, updated);
        rewind(updated);
        struct product p;
        while (ok && fread(&p, sizeof p, 1, updated) == 1) {
            printf("%d %-8s %3d\n", p.code, p.name, p.stock);
        }
    }

    if (master != NULL) { fclose(master); }
    if (transactions != NULL) { fclose(transactions); }
    if (updated != NULL && fclose(updated) == EOF) { ok = false; }
    if (!ok) {
        fprintf(stderr, "Could not update\n");
        return EXIT_FAILURE;
    }
    return EXIT_SUCCESS;
}
```

Output:

```text
Invalid transaction: M 50
10 Yerba     35
15 Tea       40
20 Sugar     25
40 Flour     60
```

Invalid transactions are **reported and do not stop the process**. In a real system they would go to an error file, so that a person can review them. What you must not do is ignore them silently.

## Replacing the master without losing data

Once the new master is complete, it has to take the place of the old one. The order of the steps matters:

1. Write **everything** to `products.new`.
2. Close it and check that `fclose` did not report an error.
3. Only then, replace the old file.

```c
/* puts new_path in the place of path; the previous version stays in backup */
bool replace(const char *path, const char *new_path, const char *backup) {
    remove(backup);                        /* it may not exist: that is not an error */
    if (rename(path, backup) != 0) {
        perror(path);
        return false;
    }
    if (rename(new_path, path) != 0) {
        perror(new_path);
        rename(backup, path);              /* go back to the initial situation */
        return false;
    }
    return true;
}
```

If the power fails during step 1, the original master is intact and you only need to run the program again. On the other hand, if you wrote directly over `products.dat`, a power cut would leave the file half done.

Keeping the backup and the transactions has another advantage: if an error is found, the process can be repeated from the starting point.

> **Portability:** `rename` and `remove` are standard functions of `<stdio.h>`. Whether `rename` overwrites an existing file depends on the system: Linux and macOS allow it, Windows does not. That is why it is a good idea to move the old file out of the way first.

## Modifying in place

Copying the whole master to change a single record is a waste. If the records have a **fixed size** and the modification neither adds nor removes any, you can write over it.

```c
#include <stdio.h>
#include <stdlib.h>

struct product {
    int code;
    char name[16];
    int stock;
};

/* adds change to the stock of the record at that position */
bool change_stock(FILE *file, long position, int change) {
    struct product p;
    long offset = position * (long)sizeof p;

    if (fseek(file, offset, SEEK_SET) != 0 || fread(&p, sizeof p, 1, file) != 1) {
        return false;
    }
    p.stock += change;
    /* reading moved forward: go back to the start of the record */
    return fseek(file, offset, SEEK_SET) == 0
           && fwrite(&p, sizeof p, 1, file) == 1;
}

int main(void) {
    struct product data[] = {{10, "Yerba", 40}, {20, "Sugar", 25}, {30, "Coffee", 12}};
    FILE *file = fopen("products.dat", "w+b");
    if (file == NULL) {
        perror("products.dat");
        return EXIT_FAILURE;
    }

    bool ok = fwrite(data, sizeof data[0], 3, file) == 3 && change_stock(file, 1, -5);
    rewind(file);
    struct product p;
    while (ok && fread(&p, sizeof p, 1, file) == 1) {
        printf("%d %-8s %3d\n", p.code, p.name, p.stock);
    }

    if (fclose(file) == EOF || !ok) {
        fprintf(stderr, "Could not modify\n");
        return EXIT_FAILURE;
    }
    return EXIT_SUCCESS;
}
```

Output:

```text
10 Yerba     40
20 Sugar     20
30 Coffee    12
```

The second `fseek` is essential. After reading, the position is at the **next** record, and without going back you would overwrite the wrong one. Besides, C requires a call to `fseek` or `rewind` when you switch from reading to writing on the same file, or the other way round.

To open an existing master and modify it, use the mode `"r+b"`. With `"w+b"`, as in this example, the file is created from scratch.

### Logical deletion

You cannot remove a record in place either, but you can **mark** it. A field `bool active` lets you delete without moving anything: it is a **logical deletion**. Programs that read the file skip the inactive records, and every so often a new file is generated without them (**physical deletion**).

## Which one is better?

| | New master | In place |
| --- | --- | --- |
| Additions and deletions | yes | only at the end or with marks |
| Cost | `O(n + m)`, reads the whole master | one record per change, if its position is known |
| If interrupted | the original stays intact | it may be left half modified |
| Best with | many transactions at once | few changes, one at a time |

And how do you know the position of a record from its key, without going through the file? That is the topic of [Indexed files](/en/courses/c/archivos-indexados).

## Common mistakes

- **Applying only one transaction per key.** The following ones are lost or reported as invalid.
- **Processing unsorted transactions.** The matching treats them as nonexistent.
- **Writing directly over the master.** An interruption destroys the data.
- **Replacing before checking `fclose`.** The new file may be incomplete.
- **Forgetting the second `fseek`** when modifying in place. The next record gets overwritten.
- **Ignoring invalid transactions.** Someone has to find out.

## Summary

- The **master** stores the state and the **transactions** store the changes: additions, deletions and modifications.
- The update is a matching by key with a control break over the transactions.
- The variable `exists` summarizes whether the record must remain in the new master.
- First the new file is written completely and then the old one is replaced, keeping a backup.
- With fixed-size records, a modification can be done in place: `fseek`, read, `fseek`, write.
- A **logical deletion** marks the record; a **physical deletion** removes it.

## Practice exercises

### Exercise 1: do the desk check

Master: `{5, 10}`, `{8, 20}` (code and stock). Transactions, in this order: `5 D`, `5 A 3`, `7 D`, `8 A 1`, `8 M -4`. What does the new master contain? Which transactions are invalid?

<details><summary>Show solution</summary>

| `key` | At the start | Transactions | At the end |
| --- | --- | --- | --- |
| 5 | exists, 10 | delete, add with 3 | exists, 3 |
| 7 | does not exist | delete: **invalid** | does not exist |
| 8 | exists, 20 | add: **invalid**, modification −4 | exists, 16 |

The new master has `{5, 3}` and `{8, 16}`.

</details>

### Exercise 2: keep the stock from going negative

Change `apply` so that a modification that would leave the stock below 0 is rejected and reported, without touching the record.

<details><summary>Show solution</summary>

It is enough to add the condition to the modification branch:

```c
} else if (t->type == 'M' && *exists && current->stock + t->quantity >= 0) {
    current->stock += t->quantity;
} else {
    printf("Invalid transaction: %c %d\n", t->type, t->code);
}
```

A transaction that does not meet it falls into the last `else`. A clearer program would give a different message for each reason.

</details>

### Exercise 3: count the results

Without running the program: a master has 100 records, and the transactions are 12 additions, 5 deletions and 30 modifications, all valid. How many records does the new master have? How many records are read in total?

<details><summary>Show solution</summary>

It has 100 + 12 − 5 = **107** records. Modifications do not change the count.

100 are read from the master and 47 transactions: **147** records, each one once. Comparing the count obtained with the expected one is a simple check that many systems make when they finish.

</details>

### Exercise 4: logical deletion

Write `bool deactivate(FILE *file, int code)`, which searches for the record by going through the file, marks it as inactive and returns whether it found it. A record that is already inactive does not count.

<details><summary>Show solution</summary>

```c
#include <stdio.h>
#include <stdlib.h>

struct product {
    int code;
    int stock;
    bool active;
};

bool deactivate(FILE *file, int code) {
    struct product p;
    rewind(file);
    while (fread(&p, sizeof p, 1, file) == 1) {
        if (p.code == code && p.active) {
            p.active = false;
            /* go back one record from the current position */
            return fseek(file, -(long)sizeof p, SEEK_CUR) == 0
                   && fwrite(&p, sizeof p, 1, file) == 1;
        }
    }
    return false;
}

int main(void) {
    struct product data[] = {{10, 40, true}, {20, 25, true}, {30, 12, true}};
    FILE *file = fopen("stock.dat", "w+b");
    if (file == NULL || fwrite(data, sizeof data[0], 3, file) != 3) {
        perror("stock.dat");
        return EXIT_FAILURE;
    }

    printf("Delete 20: %s\n", deactivate(file, 20) ? "yes" : "no");
    printf("Delete 20: %s\n", deactivate(file, 20) ? "yes" : "no");

    struct product p;
    rewind(file);
    while (fread(&p, sizeof p, 1, file) == 1) {
        if (p.active) {
            printf("%d: %d\n", p.code, p.stock);
        }
    }
    fclose(file);
    return EXIT_SUCCESS;
}
```

Output:

```text
Delete 20: yes
Delete 20: no
10: 40
30: 12
```

The second deletion does not find an active record. Product 20 still occupies its place in the file, but it is no longer shown.

</details>
