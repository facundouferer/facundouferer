---
title: 'Circular and Doubly Linked Lists'
course: 'c'
slug: 'listas-circulares-y-dobles'
description: 'Build circular lists for turns that repeat and doubly linked lists with a sentinel to insert and remove at any point in constant time.'
order: 37
lang: 'en'
published: true
---

In a circle there is no first and no last: after each person comes another, and after the last one the first comes back. The turns of a game, the songs in repeat mode and the processes that share a processor work like that.

In `estructuras-dinamicas-listas` the last node pointed to `NULL`. If it points to the first one instead, the list becomes **circular**. In this lesson you will see which problems that shape solves and how it combines with double links.

## Objectives

- Explain how a circular list differs from a linear one.
- Insert and remove in a circular list with a pointer to the **last** node.
- Traverse a ring without falling into an infinite loop.
- Solve a turn problem with elimination.
- Use a **sentinel** node to avoid the special cases.
- Insert and remove next to a known node in `O(1)`.

**Prerequisites:** `estructuras-dinamicas-listas` (nodes, ownership and doubly linked list), `memoria-dinamica` and `propiedad-y-errores-de-memoria`.

## The singly circular list

```text
      +------------------------------+
      |                              |
      v                              |
   [ 10 | *]--> [ 20 | *]--> [ 30 | *]
                                ^
                                |
                              last
```

No node has `NULL` as its next one. The list is handled with a pointer to the **last** node and not to the first. Why? Because from the last one you reach the first in one step: `last->next`. With a single pointer you have both ends, and inserting at either of them is `O(1)`.

There are two special cases:

- **Empty list:** `last` is `NULL`.
- **A single node:** it points to itself.

### Inserting at the back

The new node goes between the last and the first, and then becomes the last:

```c
bool insert_back(Node **last, int data) {
    Node *node = malloc(sizeof *node);
    if (node == NULL) {
        return false;
    }
    node->data = data;
    if (*last == NULL) {
        node->next = node;                  /* alone in the ring */
    } else {
        node->next = (*last)->next;         /* points to the first */
        (*last)->next = node;
    }
    *last = node;
    return true;
}
```

If you remove the last assignment, `*last = node`, the same code inserts **at the front**: the node ends up after the last one, that is, first. In an empty list that assignment is still needed.

### Traversing

The loop of linear lists, `while (current != NULL)`, **never ends** here. You have to stop when you get back to the starting point. Since you are already on it when you begin, the condition is checked **after** the first step: it is a job for `do-while`.

```c
void show(const Node *last) {
    if (last == NULL) {
        return;
    }
    const Node *current = last->next;        /* the first */
    do {
        printf("%d ", current->data);
        current = current->next;
    } while (current != last->next);
    printf("\n");
}
```

## A turn problem

> `n` people in a circle, numbered from 1. You count `k` at a time and the person the count lands on leaves. Counting continues from the next one. Who remains at the end?

This is the **Josephus problem**. With `n = 5` and `k = 2`, by hand: 2, 4, 1 and 5 leave, and 3 remains.

The circular list copies the situation exactly: moving on is following the link, and leaving is removing the node. There is no need to ask whether you reached the end, because there is no end.

To remove a node from a singly linked list you need the **previous** one. That is why the program advances `k - 1` steps and stops just before the one that leaves.

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

bool insert_back(Node **last, int data) {
    Node *node = malloc(sizeof *node);
    if (node == NULL) {
        return false;
    }
    node->data = data;
    if (*last == NULL) {
        node->next = node;
    } else {
        node->next = (*last)->next;
        (*last)->next = node;
    }
    *last = node;
    return true;
}

/* removes the first and returns its data; the list cannot be empty */
int remove_first(Node **last) {
    Node *first = (*last)->next;
    int data = first->data;
    if (first == *last) {
        *last = NULL;                              /* it was the only one */
    } else {
        (*last)->next = first->next;
    }
    free(first);
    return data;
}

int main(void) {
    int n = 5;
    int k = 2;
    Node *last = NULL;

    for (int i = 1; i <= n; i++) {
        if (!insert_back(&last, i)) {
            fprintf(stderr, "Out of memory\n");
            while (last != NULL) {
                remove_first(&last);
            }
            return EXIT_FAILURE;
        }
    }

    while (last->next != last) {                   /* while more than one */
        for (int step = 1; step < k; step++) {
            last = last->next;                     /* the ring turns */
        }
        printf("Leaves %d\n", remove_first(&last));
    }
    printf("Remains %d\n", remove_first(&last));
    return EXIT_SUCCESS;
}
```

Output:

```text
Leaves 2
Leaves 4
Leaves 1
Leaves 5
Remains 3
```

Look at `last = last->next`. It moves no data: it changes **where you look from**. The one that was first becomes last. That operation, turning, costs one step, and in an array it would force you to shift every element.

Each person that leaves costs `k` steps, so the total is `O(n * k)`.

## The doubly linked list with a sentinel

The doubly linked list you saw before has several special cases: inserting into an empty list, at the front, at the back, in the middle. Each one needs its `if`, and each `if` is a chance to make a mistake.

There is a way to remove them all. A node that stores no data is added, the **sentinel**, and the list becomes circular in both directions:

```text
   +--> [sentinel] <--> [ 10 ] <--> [ 20 ] <--> [ 30 ] <--+
   |                                                      |
   +------------------------------------------------------+
```

- The first one is `sentinel.next`.
- The last one is `sentinel.prev`.
- In the empty list, the sentinel points to itself in both directions.

The advantage is that **every node always has a previous one and a next one**. Inserting is always inserting between two nodes, and removing is always joining the two neighbors.

```c
/* places node right after where */
void link_after(Node *where, Node *node) {
    node->prev = where;
    node->next = where->next;
    where->next->prev = node;
    where->next = node;
}

/* joins the neighbors of the node, which is left loose */
void unlink_node(Node *node) {
    node->prev->next = node->next;
    node->next->prev = node->prev;
}
```

There is not a single `if`. In `link_after`, the order matters: `where->next` is used three times and is changed **at the end**. If it were changed earlier, the reference to the node that followed would be lost.

| I want to insert | Call |
| --- | --- |
| at the front | `link_after(&list.sentinel, node)` |
| at the back | `link_after(list.sentinel.prev, node)` |
| after a node `p` | `link_after(p, node)` |
| before a node `p` | `link_after(p->prev, node)` |

## The program: a playlist

> A list of songs on repeat. You can go forward, go back and remove the song that is playing.

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int song;
    struct Node *prev;
    struct Node *next;
} Node;

typedef struct {
    Node sentinel;              /* stores no song */
} List;

void init(List *l) {
    l->sentinel.prev = &l->sentinel;
    l->sentinel.next = &l->sentinel;
}

void link_after(Node *where, Node *node) {
    node->prev = where;
    node->next = where->next;
    where->next->prev = node;
    where->next = node;
}

void remove_node(Node *node) {
    node->prev->next = node->next;
    node->next->prev = node->prev;
    free(node);
}

bool add_back(List *l, int song) {
    Node *node = malloc(sizeof *node);
    if (node == NULL) {
        return false;
    }
    node->song = song;
    link_after(l->sentinel.prev, node);
    return true;
}

/* the song that follows, skipping the sentinel when going around */
Node *next_song(List *l, Node *current) {
    Node *n = current->next;
    return n == &l->sentinel ? n->next : n;
}

Node *previous_song(List *l, Node *current) {
    Node *n = current->prev;
    return n == &l->sentinel ? n->prev : n;
}

void show(const List *l) {
    for (const Node *n = l->sentinel.next; n != &l->sentinel; n = n->next) {
        printf("%d ", n->song);
    }
    printf("\n");
}

void destroy(List *l) {
    while (l->sentinel.next != &l->sentinel) {
        remove_node(l->sentinel.next);
    }
}

int main(void) {
    List list;
    init(&list);
    for (int s = 1; s <= 4; s++) {
        if (!add_back(&list, s)) {
            fprintf(stderr, "Out of memory\n");
            destroy(&list);
            return EXIT_FAILURE;
        }
    }
    show(&list);

    Node *playing = list.sentinel.next;            /* song 1 */
    playing = previous_song(&list, playing);       /* goes around: song 4 */
    printf("Playing %d\n", playing->song);

    Node *following = next_song(&list, playing);   /* save before removing */
    remove_node(playing);
    playing = following;
    printf("Playing %d\n", playing->song);

    show(&list);
    destroy(&list);
    return EXIT_SUCCESS;
}
```

Output:

```text
1 2 3 4 
Playing 4
Playing 1
1 2 3 
```

Three details:

- The traversal is a plain `for` again: it starts after the sentinel and ends on finding it. With an empty list it does not loop at all.
- `remove_node` searches for nothing. It receives the node and takes it out in `O(1)`, wherever it is.
- Before removing the song that is playing, the next one is saved. Reading `playing->next` after `free` would be using freed memory.

> **Careful when copying.** The neighbor nodes store the address of the sentinel, which is **inside** the `List` structure. Copying it with `other = list` leaves links that point to the original. Always pass the list by pointer.

## Which one to use?

| Structure | Pointers per node | Remove a known node | Go back | Good for |
| --- | --- | --- | --- | --- |
| Singly linear | 1 | `O(n)`: searches for the previous one | no | stacks, one-way traversals |
| Singly circular | 1 | `O(n)`; `O(1)` if you have the previous one | no | turns and rounds |
| Doubly with sentinel | 2 | `O(1)` | yes | removing or inserting at any point |

None of them lets you access element `i` without traversing. And since their nodes are scattered in memory, an array usually wins if you only append at the back and traverse.

## Common mistakes

- **Traversing a ring with `!= NULL`.** The loop does not end.
- **Traversing with `while (current != first)`** starting at the first. It does not loop at all.
- **Forgetting the single node case** when removing from the singly circular list. `last` is left pointing to freed memory.
- **Changing `where->next` before using it.** The rest of the list is lost.
- **Treating the sentinel as data.** When going around you have to skip it.
- **Using a node after freeing it.** Save the neighbor you need first.

## Summary

- In a **circular list**, the last node points to the first. With a pointer to the last you reach both ends.
- It is traversed with `do-while`, until getting back to the starting point.
- Turning the ring is moving a pointer, without touching the data.
- A **sentinel** is a node without data that removes the special cases.
- In a doubly linked list, inserting or removing next to a known node is `O(1)`.
- The price is more links to maintain and more memory per element.

## Practice exercises

### Exercise 1: follow the ring

With `n = 6` and `k = 3`, in what order do people leave and who remains?

<details><summary>Show solution</summary>

| Ring, from where the count starts | Leaves |
| --- | --- |
| 1 2 3 4 5 6 | 3 |
| 4 5 6 1 2 | 6 |
| 1 2 4 5 | 4 |
| 5 1 2 | 2 |
| 5 1 | 5 |
| 1 | remains |

With two people, the count of three goes through 5, 1 and 5 again.

</details>

### Exercise 2: count the nodes

Write `size_t count(const Node *last)` for the singly circular list. Check that it works with 0, 1 and 3 nodes.

<details><summary>Show solution</summary>

```c
#include <stdio.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

size_t count(const Node *last) {
    if (last == NULL) {
        return 0;
    }
    size_t n = 0;
    const Node *current = last;
    do {
        n++;
        current = current->next;
    } while (current != last);
    return n;
}

int main(void) {
    Node one = {1, &one};
    Node c = {30, NULL};
    Node b = {20, &c};
    Node a = {10, &b};
    c.next = &a;

    printf("%zu %zu %zu\n", count(NULL), count(&one), count(&c));
    return 0;
}
```

Output:

```text
0 1 3
```

For counting it does not matter which node you start at. The test nodes are local variables, so they are not freed.

</details>

### Exercise 3: find the bug

This version of `link_after` breaks the list. What happens when inserting between A and B?

```c
void link_after(Node *where, Node *node) {
    where->next = node;
    node->prev = where;
    node->next = where->next;
    where->next->prev = node;
}
```

<details><summary>Show solution</summary>

The first line replaces the link from A to B before having saved it. In the third one, `where->next` is already `node`, so the new node points to itself. B and the ones that follow are no longer reachable going forward, and a traversal keeps spinning on the new node.

`where->next = node` has to be the last line.

</details>

### Exercise 4: move to the front

Write `void move_to_front(List *l, Node *node)`, which takes a node to the front without allocating or freeing memory. It is the operation used by programs that remember the most recently used elements.

<details><summary>Show solution</summary>

```c
void move_to_front(List *l, Node *node) {
    node->prev->next = node->next;
    node->next->prev = node->prev;
    link_after(&l->sentinel, node);
}
```

The neighbors are joined and the same node is linked after the sentinel. It also works if the node was already first or if it is the only one. The cost is `O(1)`.

</details>
