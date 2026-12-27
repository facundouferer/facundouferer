---
title: 'Indexed Files'
course: 'c'
slug: 'archivos-indexados'
description: 'Go straight to a record of a file from its key: direct access, in-memory index, binary search, additions, deletions and rebuilding the index.'
order: 47
lang: 'en'
published: true
---

To find a topic in a book you do not read every page. You go to the **index**, look up the word, which is in alphabetical order, and jump to the page it gives.

Files work the same way. A data file can hold a million large records, and a small index says at which position each one is.

## Objectives

- Reach a record by its position with **direct access**.
- Explain what an index stores and why it is fast.
- Build an index by traversing the data file.
- Search for a key with binary search in the index and read a single record.
- Keep the index up to date when adding and deleting records.
- Save the index to disk and rebuild it when needed.

**Prerequisites:** [Files](/en/courses/c/archivos) (`fseek`, `ftell`), [Searching in arrays](/en/courses/c/busqueda-en-arreglos), [Dynamic memory](/en/courses/c/memoria-dinamica), [The standard library and error handling](/en/courses/c/biblioteca-estandar-y-errores) (`qsort`, `bsearch`) and [Updating master files](/en/courses/c/actualizacion-de-archivos-maestros).

## Direct access by position

If all the records have the same size, record number `i` starts at byte `i * sizeof(record)`. There is no need to read the earlier ones:

```c
/* reads the record at that position (the first one is 0) */
bool read_at(FILE *file, long position, struct student *s) {
    return fseek(file, position * (long)sizeof *s, SEEK_SET) == 0
           && fread(s, sizeof *s, 1, file) == 1;
}
```

Reading record 900,000 costs the same as reading the first one. The problem is that nobody asks for "record 4": people ask for **the student with ID 5120**. Something is missing to translate a key into a position.

## What an index is

An **index** is a table with one pair for each record: the **key** and the **position** in the data file. The table is sorted by key.

| Data file | | | | Index | |
| --- | --- | --- | --- | --- | --- |
| **position** | **ID** | **name** | | **ID** | **position** |
| 0 | 5310 | Ana | | 5120 | 2 |
| 1 | 5200 | Luis | | 5200 | 1 |
| 2 | 5120 | Marta | | 5310 | 0 |
| 3 | 5405 | Pedro | | 5405 | 3 |

Notice two things:

- The data is **not sorted**: it stays in the order in which it was loaded. The index provides the order.
- The index is much smaller than the data. An entry takes a few bytes, even if each student has an address, a phone number and a photo. That is why it usually fits in memory.

To search for ID 5120: binary search in the index, which gives position 2, and **a single read** of the data file.

## Building the index

Traverse the file once, store the key and the position of each record, and sort the table.

```text
position ← 0
found ← read(data, s)
while found
    if s is active
        add (s.id, position) to the index
    position ← position + 1
    found ← read(data, s)
sort the index by id
```

The position **always** advances, also for deleted records: they still take up their place in the file.

## The complete program

```c
#include <stdio.h>
#include <stdlib.h>

struct student {
    int id;
    char name[20];
    bool active;
};

struct entry {
    int id;
    long position;
};

struct index {
    struct entry *entries;   /* sorted by id */
    size_t count;
};

int compare(const void *a, const void *b) {
    const struct entry *x = a;
    const struct entry *y = b;
    return (x->id > y->id) - (x->id < y->id);
}

/* traverses data and builds the index; the caller frees idx->entries */
bool build(FILE *data, struct index *idx) {
    struct student s;
    long position = 0;
    idx->entries = NULL;
    idx->count = 0;

    rewind(data);
    while (fread(&s, sizeof s, 1, data) == 1) {
        if (s.active) {
            struct entry *more = realloc(idx->entries, (idx->count + 1) * sizeof *more);
            if (more == NULL) {
                free(idx->entries);
                idx->entries = NULL;
                idx->count = 0;
                return false;
            }
            idx->entries = more;
            idx->entries[idx->count] = (struct entry){s.id, position};
            idx->count++;
        }
        position++;
    }
    if (idx->count > 0) {
        qsort(idx->entries, idx->count, sizeof idx->entries[0], compare);
    }
    return !ferror(data);
}

/* returns the position of the id in the data file, or -1 if it is not there */
long find(const struct index *idx, int id) {
    struct entry key = {id, 0};
    if (idx->count == 0) {
        return -1;
    }
    const struct entry *e = bsearch(&key, idx->entries, idx->count,
                                    sizeof idx->entries[0], compare);
    return e == NULL ? -1 : e->position;
}

bool read_at(FILE *file, long position, struct student *s) {
    return fseek(file, position * (long)sizeof *s, SEEK_SET) == 0
           && fread(s, sizeof *s, 1, file) == 1;
}

int main(void) {
    struct student initial[] = {
        {5310, "Ana", true}, {5200, "Luis", true}, {5120, "Marta", true}, {5405, "Pedro", true},
    };
    FILE *data = fopen("students.dat", "w+b");
    if (data == NULL || fwrite(initial, sizeof initial[0], 4, data) != 4) {
        perror("students.dat");
        return EXIT_FAILURE;
    }

    struct index idx;
    if (!build(data, &idx)) {
        fprintf(stderr, "Could not build the index\n");
        fclose(data);
        return EXIT_FAILURE;
    }

    int queries[] = {5120, 5405, 5300};
    for (int i = 0; i < 3; i++) {
        struct student s;
        long position = find(&idx, queries[i]);
        if (position >= 0 && read_at(data, position, &s)) {
            printf("%d: %s (position %ld)\n", s.id, s.name, position);
        } else {
            printf("%d: not found\n", queries[i]);
        }
    }

    free(idx.entries);
    fclose(data);
    return EXIT_SUCCESS;
}
```

Output:

```text
5120: Marta (position 2)
5405: Pedro (position 3)
5300: not found
```

The search for 5300 does not even touch the disk: the index is enough to know it is not there.

> Calling `realloc` for every record keeps the example short. With many records it is better to double the capacity, as you saw in [Dynamic memory](/en/courses/c/memoria-dinamica), or to compute the count with `fseek` to the end and `ftell`.

## How much you gain

With a million students:

| Method | Reads of the data file |
| --- | --- |
| Traverse the file | up to 1,000,000 |
| Binary search in the file, if it is sorted | about 20 |
| Index in memory | **1** |

The search in the index is `O(log n)`, about 20 comparisons, but it happens in memory. The disk is used only once.

In exchange you pay with memory for the table, with an initial traversal to build it and with extra work on every addition and every deletion.

## Keeping the index up to date

The index and the data tell the same story twice. If one changes and the other does not, the program gives wrong answers.

**Addition.** The record is appended **at the end** of the data file: nothing has to move. Then the entry is inserted in its place inside the index, shifting the larger ones, as in insertion sort.

```c
/* adds s to the file and to the index; false if the id already exists or there is an error */
bool add(FILE *data, struct index *idx, const struct student *s) {
    if (find(idx, s->id) >= 0) {
        return false;
    }
    struct entry *more = realloc(idx->entries, (idx->count + 1) * sizeof *more);
    if (more == NULL) {
        return false;
    }
    idx->entries = more;

    if (fseek(data, 0, SEEK_END) != 0) {
        return false;
    }
    long position = ftell(data) / (long)sizeof *s;
    if (position < 0 || fwrite(s, sizeof *s, 1, data) != 1) {
        return false;
    }

    size_t i = idx->count;
    while (i > 0 && idx->entries[i - 1].id > s->id) {
        idx->entries[i] = idx->entries[i - 1];
        i--;
    }
    idx->entries[i] = (struct entry){s->id, position};
    idx->count++;
    return true;
}
```

The order of the steps is deliberate: first you check and get the memory, then you write to the file and **at the end** you change the index. If something fails along the way, the index still describes what is in the file.

**Deletion.** The record is marked as inactive (logical deletion) and its entry is removed from the index. The position of the others does not change, so their entries are still correct.

**Modification.** If the key does not change, the index is not touched: you find the position and write in place. If the key changes, it is a removal and an insertion in the index.

## The index is also a file

Rebuilding the index every time the program starts forces you to read all the data. You can save the table to its own file when finishing and load it with a single `fread` when starting.

The risk is that the program is interrupted after modifying the data and before saving the index. The rule that solves it is simple: **the data rules**. The index can always be rebuilt from the data, but not the other way round. At any doubt (the index file is missing, has a strange size or its count does not match), it is rebuilt.

One file can have several indexes, one for each way of searching: by ID, by surname, by enrollment date. The data is stored only once and each index provides a different order.

> Databases work with this same idea. When the index is too large for memory, they organize it on disk as a tree, a relative of the ones you saw in [Binary trees](/en/courses/c/arboles-binarios).

## Common mistakes

- **Storing the position and moving the records afterwards.** All the entries become wrong. That is why additions go at the end and deletions are logical.
- **Not counting the inactive records when building.** The positions end up shifted.
- **Updating the index before writing the data.** If the write fails, the index points to a record that does not exist.
- **Confusing position with byte.** `fseek` takes bytes: you must multiply by the record size.
- **Using `bsearch` with an unsorted index.** It may fail to find keys that are there.
- **Treating the index as the source of truth.** If it does not match the data, the index is rebuilt.

## Summary

- With fixed-size records, `fseek` lets you read any position without traversing the earlier ones.
- An **index** is a sorted table of key and position pairs, small and in memory.
- Searching is a binary search in the index plus **one** read of the data file.
- Additions go at the end of the file; deletions are logical; the index is updated after the data.
- The index can be saved to disk, and it can always be rebuilt from the data.
- A file can have several indexes, one for each search key.

## Practice exercises

### Exercise 1: build the index by hand

The file contains, in this order: `40`, `10`, `30` (inactive), `20`. Write the index. What does it look like after adding `15`?

<details><summary>Show solution</summary>

When building it:

| key | position |
| --- | --- |
| 10 | 1 |
| 20 | 3 |
| 40 | 0 |

30 does not appear, but it takes position 2. That is why 20 is at 3.

15 is written at the end, at position 4, and its entry is inserted between 10 and 20: `(10, 1) (15, 4) (20, 3) (40, 0)`.

</details>

### Exercise 2: sorted listing

Using the index, show the students sorted by ID **without sorting the data file**. How many reads does it make?

<details><summary>Show solution</summary>

```c
void list(FILE *data, const struct index *idx) {
    struct student s;
    for (size_t i = 0; i < idx->count; i++) {
        if (read_at(data, idx->entries[i].position, &s)) {
            printf("%d %s\n", s.id, s.name);
        }
    }
}
```

It makes one read per active student. The traversal follows the order of the index and jumps from one place of the file to another. With the data of the lesson it shows 5120 Marta, 5200 Luis, 5310 Ana and 5405 Pedro.

</details>

### Exercise 3: remove an entry

Write `bool remove_entry(struct index *idx, int id)`, which removes an entry from the index keeping the order. Test it with the entries `{10, 1}, {20, 3}, {40, 0}` and remove 20.

<details><summary>Show solution</summary>

```c
#include <stdio.h>

struct entry {
    int id;
    long position;
};

struct index {
    struct entry *entries;
    size_t count;
};

bool remove_entry(struct index *idx, int id) {
    size_t i = 0;
    while (i < idx->count && idx->entries[i].id != id) {
        i++;
    }
    if (i == idx->count) {
        return false;
    }
    for (; i + 1 < idx->count; i++) {
        idx->entries[i] = idx->entries[i + 1];
    }
    idx->count--;
    return true;
}

int main(void) {
    struct entry table[] = {{10, 1}, {20, 3}, {40, 0}};
    struct index idx = {table, 3};

    printf("%s\n", remove_entry(&idx, 20) ? "removed" : "not found");
    for (size_t i = 0; i < idx.count; i++) {
        printf("%d -> %ld\n", idx.entries[i].id, idx.entries[i].position);
    }
    return 0;
}
```

Output:

```text
removed
10 -> 1
40 -> 0
```

The position of 40 does not change: the data file did not move.

</details>

### Exercise 4: compact

After many logical deletions, the file is full of inactive records. Describe the steps to generate a file without them. What happens to the index?

<details><summary>Show solution</summary>

1. Traverse the data and copy only the active records to a new file.
2. Close the new file and check that there were no errors.
3. Replace the old file, keeping a backup, as in [Updating master files](/en/courses/c/actualizacion-de-archivos-maestros).
4. **Rebuild the index** from the new file.

Step 4 is mandatory: when records are removed, the ones behind them changed position and the old entries are no longer valid.

</details>
