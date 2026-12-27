---
title: 'Balanced Trees (AVL)'
course: 'c'
slug: 'arboles-balanceados-avl'
description: 'Keep a search tree always short: height, balance factor, the four imbalance cases and the rotations that guarantee O(log n) searches.'
order: 42
lang: 'en'
published: true
---

A binary search tree promises to find one value among a million in about 20 steps. But if the data arrives sorted, the tree turns into a list and the promise breaks: it may need a million.

An **AVL tree** corrects itself. After each insertion it checks whether some branch grew too much and, if so, rearranges a few pointers. The name comes from its authors, Adelson-Velsky and Landis, who published it in 1962.

## Objectives

- Explain why a search tree can degenerate.
- Compute the height and the **balance factor** of a node.
- Perform a left and a right rotation, and justify that it preserves the order.
- Recognize the four imbalance cases.
- Insert into an AVL tree and follow the process by hand.
- Judge when a balanced tree is worth it.

**Prerequisites:** `arboles-binarios` (insertion, height and cost), `recursividad` and `punteros-arreglos-y-estructuras`.

## The problem

Insert 10, 20, 30, 40, 50 into a plain search tree and into a balanced one:

```text
  plain                       balanced

  10                              20
    \                            /  \
     20                        10    40
       \                            /  \
        30                        30    50
          \
           40
             \
              50

  height 5                    height 3
```

Both contain the same values and both obey the rule: smaller on the left, larger on the right. What changes is the **shape**, and the cost of searching depends on the height.

## Height and balance factor

With the convention from `arboles-binarios`, an empty tree has height 0 and a leaf has height 1.

The **balance factor** of a node is the difference between the heights of its two sides:

```text
balance_factor = height(left) - height(right)
```

| Factor | Meaning |
| --- | --- |
| 0 | both sides are equally tall |
| 1 | the left side is one level taller |
| -1 | the right side is one level taller |
| 2 or -2 | **unbalanced**: it must be fixed |

A tree is **AVL** if it is a search tree and **all** its nodes have factor -1, 0 or 1. It does not need to be perfect, only that no node has one side more than one level taller than the other. With that condition, the height never exceeds about 1.44 times `log₂ n`.

Computing the height by traversing the tree on every insertion would cost `O(n)`. That is why each node **stores** its own, and it is updated on the way back from the recursion.

## The rotation

The correction is a **rotation**: a child moves up to take its parent's place, and the parent moves down.

```text
      y                          x
     / \     to the right       / \
    x   C    ------------>     A   y
   / \                            / \
  A   B      <------------       B   C
              to the left
```

`A`, `B` and `C` are whole subtrees, which may be empty. In the right rotation, `x` moves up and `y` becomes its right child. What happens to `B`, which was on the right of `x`? It becomes the left child of `y`.

**Is the order preserved?** In the drawing on the left, the values in order are A, x, B, y, C. In the one on the right, they are too. `B` holds the values between `x` and `y`, and in both trees it stays between them. A rotation changes the shape, never the order.

In code it is two pointer changes and two heights to recompute:

```c
Node *rotate_right(Node *y) {
    Node *x = y->left;
    y->left = x->right;     /* B changes parent */
    x->right = y;
    update_height(y);          /* first the one that ended below */
    update_height(x);
    return x;                      /* the new root of this subtree */
}
```

The function returns the new root, so that the parent can link it. The order of the updates matters: the height of `x` depends on that of `y`.

The cost is constant. It does not matter that `A`, `B` and `C` have thousands of nodes, because they move whole with one pointer.

## The four cases

When inserting, the imbalance appears on the path from the new node up to the root. It is fixed at the **first** one found going up. The case depends on which child and which grandchild holds the branch that grew:

| Case | Node factor | Where it grew | Correction |
| --- | --- | --- | --- |
| Left-left | 2 | left side of the left child | rotate right |
| Right-right | -2 | right side of the right child | rotate left |
| Left-right | 2 | right side of the left child | rotate the child left and the node right |
| Right-left | -2 | left side of the right child | rotate the child right and the node left |

The first two are a **straight line** and are solved with one rotation:

```text
  30                20
  /                /  \
 20      -->     10    30
 /
10
```

The other two are an **elbow**. A single rotation is not enough: it only flips the elbow to the other side. First it is straightened and then rotated:

```text
  30              30              20
  /               /              /  \
 10      -->    20      -->    10    30
   \            /
    20        10

        rotate 10         rotate 30
         to the left      to the right
```

The middle value is the one that ends up on top, in all four cases.

## Inserting

It is the usual insertion, with three more steps **on the way back** of the recursion: update the height, compute the factor and fix if needed.

```text
insert(node, value)
    if node is empty
        return a new node
    insert on the corresponding side
    update the height of node
    return balanced node
```

Since the recursion returns along the same path it went down, it checks exactly the nodes whose height could have changed.

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int value;
    int height;
    struct Node *left;
    struct Node *right;
} Node;

int height(const Node *n) {
    return n == NULL ? 0 : n->height;
}

int balance_factor(const Node *n) {
    return height(n->left) - height(n->right);
}

void update_height(Node *n) {
    int l = height(n->left);
    int r = height(n->right);
    n->height = 1 + (l > r ? l : r);
}

Node *rotate_right(Node *y) {
    Node *x = y->left;
    y->left = x->right;
    x->right = y;
    update_height(y);
    update_height(x);
    return x;
}

Node *rotate_left(Node *x) {
    Node *y = x->right;
    x->right = y->left;
    y->left = x;
    update_height(x);
    update_height(y);
    return y;
}

/* fixes the node if needed and returns the root of the subtree */
Node *balance(Node *n) {
    if (balance_factor(n) == 2) {
        if (balance_factor(n->left) < 0) {              /* elbow */
            n->left = rotate_left(n->left);
        }
        return rotate_right(n);
    }
    if (balance_factor(n) == -2) {
        if (balance_factor(n->right) > 0) {             /* elbow */
            n->right = rotate_right(n->right);
        }
        return rotate_left(n);
    }
    return n;
}

/* inserts value into *root; false only if out of memory. Duplicates are ignored. */
bool insert(Node **root, int value) {
    if (*root == NULL) {
        *root = malloc(sizeof **root);
        if (*root == NULL) {
            return false;
        }
        **root = (Node){value, 1, NULL, NULL};
        return true;
    }
    bool ok = true;
    if (value < (*root)->value) {
        ok = insert(&(*root)->left, value);
    } else if (value > (*root)->value) {
        ok = insert(&(*root)->right, value);
    }
    update_height(*root);
    *root = balance(*root);
    return ok;
}

/* prints the tree sideways: root on the left, larger values on top */
void print_tree(const Node *n, int level) {
    if (n != NULL) {
        print_tree(n->right, level + 1);
        printf("%*s%d\n", level * 4, "", n->value);
        print_tree(n->left, level + 1);
    }
}

void destroy(Node *n) {
    if (n != NULL) {
        destroy(n->left);
        destroy(n->right);
        free(n);
    }
}

int main(void) {
    int values[] = {10, 20, 30, 40, 50, 25};
    Node *root = NULL;

    for (int i = 0; i < 6; i++) {
        if (!insert(&root, values[i])) {
            fprintf(stderr, "Out of memory\n");
            destroy(root);
            return EXIT_FAILURE;
        }
    }
    print_tree(root, 0);
    printf("Height: %d\n", height(root));
    destroy(root);
    return EXIT_SUCCESS;
}
```

Output:

```text
        50
    40
30
        25
    20
        10
Height: 3
```

### The process step by step

| Inserted | First unbalanced node | Case | Result |
| --- | --- | --- | --- |
| 10, 20 | none | | 10 with 20 on the right |
| 30 | 10 (factor -2) | right-right | 20 is the root, with 10 and 30 |
| 40 | none | | 40 on the right of 30 |
| 50 | 30 (factor -2) | right-right | 40 moves up, with 30 and 50 |
| 25 | 20 (factor -2) | right-left | 30 is the root, with 20 and 40 |

In the last step, 25 goes to the left of 30, which is the left child of 40. Node 20 has its right side two levels taller, and the branch grew towards the **left** of 40: it is an elbow. 40 is rotated to the right and then 20 to the left. 25, which was between 20 and 30, ends up as the right child of 20.

## Searching and deleting

**Searching** does not change: an AVL tree is a search tree, and the same function works. What changes is the guarantee: since the height is `O(log n)`, so is the search, **always**.

**Deleting** works as in `arboles-binarios` and adds the same three steps on the way back. There is one difference: an insertion needs at most one correction (single or double), while a deletion may need several, one per level. The cost is still `O(log n)`.

## When is it worth it?

| | Plain tree | AVL | Sorted array |
| --- | --- | --- | --- |
| Search, worst case | `O(n)` | `O(log n)` | `O(log n)` |
| Insert, worst case | `O(n)` | `O(log n)` | `O(n)` |
| Traverse in order | `O(n)` | `O(n)` | `O(n)` |
| Extra memory | two pointers per value | two pointers and the height | none |
| Code | simple | more complex | simple |

- If the data **does not change**, a sorted array with binary search is simpler and faster.
- If it changes and you have to search it a lot or traverse it in order, a balanced tree is a good choice.
- A plain tree is enough if the data arrives in random order and you do not need guarantees.

**Red-black** trees solve the same problem with a looser condition: they end up somewhat taller, but perform fewer rotations. Many libraries in other languages use them.

## Common mistakes

- **Not linking the root returned by the rotation.** The parent keeps pointing to the node that moved down, and part of the tree is lost.
- **Updating the heights in the wrong order.** First the node that moved down, then the one that moved up.
- **Forgetting the middle subtree.** It is `B`, which changes parent.
- **Solving an elbow with a single rotation.** The tree stays just as tall.
- **Computing the factor with old heights.** The height is updated before looking at the factor.
- **Asking for the height of a null pointer.** A function that returns 0 for `NULL` avoids the problem.

## Summary

- The cost of a search tree depends on its **height**, and with sorted data it can degenerate.
- The **balance factor** is the left height minus the right height. In an AVL tree it is -1, 0 or 1 in every node.
- A **rotation** changes the shape without changing the order and costs `O(1)`.
- There are four cases: two in a line, with one rotation, and two in an elbow, with two.
- Insertion corrects on the way back from the recursion.
- Searching, inserting and deleting are `O(log n)` in the worst case.

## Practice exercises

### Exercise 1: factors by hand

In the tree with root 50, with children 30 and 70, where 30 has a left child 20 and 20 has a left child 10, compute the height and the factor of each node. Is it AVL?

<details><summary>Show solution</summary>

| Node | Height | Factor |
| --- | --- | --- |
| 10 | 1 | 0 |
| 20 | 2 | 1 |
| 30 | 3 | **2** |
| 70 | 1 | 0 |
| 50 | 4 | **2** |

It is not AVL. The first one going up from 10 is 30, in the left-left case. With one right rotation, 20 moves up with 10 and 30 as children. The height of 50 becomes 3 and its factor, 1: a single correction fixes both.

</details>

### Exercise 2: recognize the case

Which case occurs and what tree remains when inserting, into an empty tree: a) 3, 2, 1; b) 1, 3, 2; c) 3, 1, 2?

<details><summary>Show solution</summary>

- a) Left-left: one right rotation.
- b) Right-left: rotate 3 to the right and 1 to the left.
- c) Left-right: rotate 1 to the left and 3 to the right.

All three end up the same: 2 at the root, with 1 and 3 as children.

</details>

### Exercise 3: is it AVL?

Write a function that checks whether a tree meets the balance condition **without trusting** the stored heights. It must visit each node only once.

<details><summary>Show solution</summary>

```c
#include <stdio.h>

typedef struct Node {
    int value;
    struct Node *left;
    struct Node *right;
} Node;

/* returns the height, or -1 if some node is unbalanced */
int height_if_balanced(const Node *n) {
    if (n == NULL) {
        return 0;
    }
    int l = height_if_balanced(n->left);
    int r = height_if_balanced(n->right);
    if (l < 0 || r < 0 || l - r > 1 || r - l > 1) {
        return -1;
    }
    return 1 + (l > r ? l : r);
}

int main(void) {
    Node one = {1, NULL, NULL};
    Node three = {3, NULL, NULL};
    Node two = {2, &one, &three};

    Node c = {30, NULL, NULL};
    Node b = {20, NULL, &c};
    Node a = {10, NULL, &b};

    printf("%d %d\n", height_if_balanced(&two), height_if_balanced(&a));
    return 0;
}
```

Output:

```text
2 -1
```

A single value carries two pieces of information: the height, or the signal that there is an imbalance. It is a good function to test the insertion.

</details>

### Exercise 4: find the mistake

With this version of the insertion, the tree loses nodes. Why?

```c
update_height(*root);
balance(*root);
return ok;
```

<details><summary>Show solution</summary>

The value returned by `balance` is ignored. After a rotation, the root of the subtree is **another** node, but `*root` still points to the one that moved down. The one that moved up and its whole other branch are no longer reachable: data and memory are lost.

The correct line is `*root = balance(*root);`. Since `root` is the address of the parent's field, that assignment links the new root where it belongs.

</details>
