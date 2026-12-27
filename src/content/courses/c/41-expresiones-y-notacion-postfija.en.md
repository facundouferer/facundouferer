---
title: 'Expressions and Postfix Notation'
course: 'c'
slug: 'expresiones-y-notacion-postfija'
description: 'Evaluate arithmetic expressions the way a compiler does: postfix notation, conversion with a stack of operators and expression trees.'
order: 41
lang: 'en'
published: true
---

To compute `2 + 3 * 4` you do not go from left to right: you know the multiplication goes first. A program that receives that expression as text has to find that out.

The classic solution uses two structures you already know. A **stack** puts the operations in order and a **tree** keeps the shape of the expression. It is a small version of what the compiler does with every line of your program.

## Objectives

- Tell infix, prefix and postfix notation apart.
- Evaluate a postfix expression with a stack of numbers.
- Convert from infix to postfix with a stack of operators, respecting precedence and parentheses.
- Represent an expression with a tree and evaluate it in postorder.
- Relate the tree traversals to the three notations.
- Detect malformed expressions.

**Prerequisites:** `estructuras-dinamicas-pilas`, `arboles-binarios` (traversals) and `secuencias-de-caracteres`.

## Three ways of writing the same thing

| Notation | Where the operator goes | `(2 + 3) * 4` | `2 + 3 * 4` |
| --- | --- | --- | --- |
| **Infix** | between the operands | `(2 + 3) * 4` | `2 + 3 * 4` |
| **Prefix** | before | `* + 2 3 4` | `+ 2 * 3 4` |
| **Postfix** | after | `2 3 + 4 *` | `2 3 4 * +` |

Infix is comfortable for people, but it needs **precedence** and **parentheses**. Postfix needs neither: the order in which the operators appear **is** the order in which they are computed.

Postfix is also called reverse Polish notation.

To keep things simple, in the programs of this lesson each number is **a single digit**, and the operations are `+`, `-`, `*` and integer `/`.

## Evaluating a postfix expression

It is traversed from left to right with a stack of numbers:

- if a **number** arrives, it is pushed
- if an **operator** arrives, two numbers are popped, the operation is done and the result is pushed

```text
for each symbol s
    if s is a number
        push s
    else
        b ← pop
        a ← pop
        push a s b
the result is the only thing left on the stack
```

With `2 3 4 * +`:

| Symbol | Action | Stack (top on the right) |
| --- | --- | --- |
| `2` | push | 2 |
| `3` | push | 2 3 |
| `4` | push | 2 3 4 |
| `*` | 3 * 4 | 2 12 |
| `+` | 2 + 12 | 14 |

**The order of the operands matters.** The first one popped is the one on the **right**. In `8 2 -` the 2 comes out first and then the 8, and the calculation is 8 - 2.

## From infix to postfix

Compare `2 + 3 * 4` with `2 3 4 * +`: the numbers appear **in the same order**. The only things that move are the operators. Each one has to wait until its right operand is complete.

The ones that wait are kept in a **stack of operators**. When a new one arrives, the ones that must be computed earlier come out first.

```text
for each symbol s
    if s is a number
        write it to the output
    if s is (
        push s
    if s is )
        move operators from the stack to the output until finding (
        discard the (
    if s is an operator
        while the top holds an operator with precedence greater than or equal to that of s
            move it to the output
        push s
at the end, move all the remaining ones to the output
```

With `8 - (2 + 1) * 2`:

| Symbol | Output | Stack of operators |
| --- | --- | --- |
| `8` | 8 | |
| `-` | 8 | - |
| `(` | 8 | - ( |
| `2` | 8 2 | - ( |
| `+` | 8 2 | - ( + |
| `1` | 8 2 1 | - ( + |
| `)` | 8 2 1 + | - |
| `*` | 8 2 1 + | - * |
| `2` | 8 2 1 + 2 | - * |
| end | 8 2 1 + 2 * - | |

When the `*` arrives, the `-`, of lower precedence, is on top: it keeps waiting, because its right operand is not complete yet.

Why "greater than **or equal**"? Because of associativity. `8 - 3 - 2` means `(8 - 3) - 2`. With "or equal", the first `-` comes out before the second one is pushed and you get `8 3 - 2 -`, which gives 3. Without it you would get `8 3 2 - -`, which gives 7.

The opening parenthesis works like a partition in the stack: the operators from outside stay underneath, and nothing takes them out until it is closed.

## The program

Both algorithms use fixed-size stacks, because the length of the text limits how many items there can be.

```c
#include <ctype.h>
#include <stdio.h>
#include <string.h>

enum { MAX = 64 };

int precedence(char op) {
    return op == '*' || op == '/' ? 2 : 1;
}

bool is_operator(char c) {
    return c == '+' || c == '-' || c == '*' || c == '/';
}

/* writes the postfix version to output; false if parentheses do not match */
bool to_postfix(const char *infix, char output[MAX]) {
    char stack[MAX];
    int top = 0;           /* number of operators on the stack */
    int k = 0;

    if (strlen(infix) >= MAX) {
        return false;
    }
    for (const char *p = infix; *p != '\0'; p++) {
        if (isdigit((unsigned char)*p)) {
            output[k++] = *p;
        } else if (*p == '(') {
            stack[top++] = *p;
        } else if (*p == ')') {
            while (top > 0 && stack[top - 1] != '(') {
                output[k++] = stack[--top];
            }
            if (top == 0) {
                return false;                    /* extra ) */
            }
            top--;                               /* discards the ( */
        } else if (is_operator(*p)) {
            while (top > 0 && stack[top - 1] != '('
                   && precedence(stack[top - 1]) >= precedence(*p)) {
                output[k++] = stack[--top];
            }
            stack[top++] = *p;
        } else if (*p != ' ') {
            return false;                        /* unknown symbol */
        }
    }
    while (top > 0) {
        if (stack[top - 1] == '(') {
            return false;                        /* missing ) */
        }
        output[k++] = stack[--top];
    }
    output[k] = '\0';
    return true;
}

/* evaluates a postfix expression; false if malformed or it divides by zero */
bool evaluate(const char *postfix, int *result) {
    int stack[MAX];
    int top = 0;

    for (const char *p = postfix; *p != '\0'; p++) {
        if (isdigit((unsigned char)*p)) {
            stack[top++] = *p - '0';
            continue;
        }
        if (top < 2) {
            return false;                        /* missing operands */
        }
        int b = stack[--top];                    /* the right one comes out first */
        int a = stack[--top];
        switch (*p) {
            case '+': stack[top++] = a + b; break;
            case '-': stack[top++] = a - b; break;
            case '*': stack[top++] = a * b; break;
            default:
                if (b == 0) {
                    return false;
                }
                stack[top++] = a / b;
        }
    }
    if (top != 1) {
        return false;                            /* extra operands */
    }
    *result = stack[0];
    return true;
}

int main(void) {
    const char *expressions[] = {
        "2 + 3 * 4", "(2 + 3) * 4", "8 - 3 - 2", "8 - (2 + 1) * 2", "(2 + 3", "2 + * 3",
    };

    for (size_t i = 0; i < sizeof expressions / sizeof expressions[0]; i++) {
        char postfix[MAX];
        int result;
        if (to_postfix(expressions[i], postfix) && evaluate(postfix, &result)) {
            printf("%-16s %-8s = %d\n", expressions[i], postfix, result);
        } else {
            printf("%-16s error\n", expressions[i]);
        }
    }
    return 0;
}
```

Output:

```text
2 + 3 * 4        234*+    = 14
(2 + 3) * 4      23+4*    = 20
8 - 3 - 2        83-2-    = 3
8 - (2 + 1) * 2  821+2*-  = 2
(2 + 3           error
2 + * 3          error
```

Each symbol goes once into the output or onto the stack, and leaves the stack at most once. Even though there is a `while` inside the `for`, the cost is `O(n)`.

The `evaluate` function detects errors through the number of items: if there are fewer than two when an operator arrives, operands are missing; if more than one is left at the end, there are too many.

> This program accepts some badly written expressions whose postfix form turns out to be valid, such as `2 3 +`. A complete parser also checks that numbers and operators alternate. That is one of the exercises.

## The tree of an expression

Postfix is a flat list. The full structure is easier to see in a tree: the **operators** are internal nodes and the **numbers** are leaves.

```text
  2 + 3 * 4           (2 + 3) * 4

     +                     *
    / \                   / \
   2   *                 +   4
      / \               / \
     3   4             2   3
```

The parentheses do not appear. The shape of the tree says what is computed first: whatever is **deeper**.

The three traversals you know give the three notations:

| Traversal | `(2 + 3) * 4` |
| --- | --- |
| Preorder | `* + 2 3 4` (prefix) |
| Inorder, adding parentheses | `((2 + 3) * 4)` (infix) |
| Postorder | `2 3 + 4 *` (postfix) |

Evaluating the tree is a **postorder** traversal: each child is computed first and then the operator is applied.

To build it, the evaluation algorithm is used with a single change: the stack holds **trees** instead of numbers. A number creates a leaf. An operator pops two trees and joins them under a new node.

```c
#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>

enum { MAX = 64 };

typedef struct Node {
    char symbol;                  /* a digit or an operator */
    struct Node *left;
    struct Node *right;
} Node;

Node *create(char symbol, Node *left, Node *right) {
    Node *n = malloc(sizeof *n);
    if (n != NULL) {
        *n = (Node){symbol, left, right};
    }
    return n;
}

void destroy(Node *n) {
    if (n != NULL) {
        destroy(n->left);
        destroy(n->right);
        free(n);
    }
}

/* builds the tree of a postfix expression; NULL if there is an error.
   The caller owns the tree. */
Node *build(const char *postfix) {
    Node *stack[MAX];
    int top = 0;
    bool ok = true;

    for (const char *p = postfix; ok && *p != '\0'; p++) {
        Node *left = NULL;
        Node *right = NULL;
        bool is_number = isdigit((unsigned char)*p) != 0;

        if (!is_number && top >= 2) {
            right = stack[--top];
            left = stack[--top];
        } else if (!is_number) {
            ok = false;
        }
        if (ok && top < MAX) {
            Node *n = create(*p, left, right);
            if (n != NULL) {
                stack[top++] = n;
                continue;
            }
        }
        ok = false;
        destroy(left);
        destroy(right);
    }
    if (ok && top == 1) {
        return stack[0];
    }
    while (top > 0) {
        destroy(stack[--top]);
    }
    return NULL;
}

/* the expression cannot contain a division by zero */
int compute(const Node *n) {
    if (n->left == NULL) {
        return n->symbol - '0';               /* leaf: a number */
    }
    int a = compute(n->left);
    int b = compute(n->right);
    switch (n->symbol) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        default:  return a / b;
    }
}

void print_infix(const Node *n) {
    if (n->left == NULL) {
        printf("%c", n->symbol);
        return;
    }
    printf("(");
    print_infix(n->left);
    printf(" %c ", n->symbol);
    print_infix(n->right);
    printf(")");
}

int main(void) {
    Node *tree = build("821+2*-");
    if (tree == NULL) {
        fprintf(stderr, "Invalid expression\n");
        return EXIT_FAILURE;
    }
    print_infix(tree);
    printf(" = %d\n", compute(tree));
    destroy(tree);
    return EXIT_SUCCESS;
}
```

Output:

```text
(8 - ((2 + 1) * 2)) = 2
```

What is the tree for, if the stack already gave the result? With the tree the same expression can be evaluated many times, simplified or translated into another language. A compiler builds one for each expression and generates the instructions by traversing it.

## Common mistakes

- **Swapping the operands.** The first one popped is the right one. With `+` and `*` it does not show; with `-` and `/` it does.
- **Using `>` instead of `>=`** when comparing precedences. `8 - 3 - 2` gives 7.
- **Popping operators through a `(`.** The parenthesis stops the unloading.
- **Forgetting to empty the stack at the end.** Operators are missing from the output.
- **Popping without checking** that there are two operands.
- **Writing the parentheses to the output.** Postfix does not carry them.

## Summary

- In **postfix** notation the operator goes after its operands and neither precedence nor parentheses are needed.
- It is evaluated with a stack of numbers: push the numbers and operate on the last two.
- To convert from infix, a stack of **operators** is used, and they come out when another of lower or equal precedence arrives, on a `)` or at the end.
- An **expression tree** has operators in the internal nodes and numbers in the leaves.
- The preorder, inorder and postorder traversals give the prefix, infix and postfix notations.
- Evaluating, converting and building the tree cost `O(n)`.

## Practice exercises

### Exercise 1: by hand

Convert to postfix and evaluate: a) `7 - 2 * 3`, b) `(7 - 2) * 3`, c) `8 / 4 / 2`, d) `1 + (6 - 2) * (3 + 1)`.

<details><summary>Show solution</summary>

| Infix | Postfix | Result |
| --- | --- | --- |
| `7 - 2 * 3` | `7 2 3 * -` | 1 |
| `(7 - 2) * 3` | `7 2 - 3 *` | 15 |
| `8 / 4 / 2` | `8 4 / 2 /` | 1 |
| `1 + (6 - 2) * (3 + 1)` | `1 6 2 - 3 1 + * +` | 17 |

</details>

### Exercise 2: follow the stack

Show the contents of the stack after each symbol when evaluating `9 3 / 2 5 * +`. What is the infix expression?

<details><summary>Show solution</summary>

| Symbol | Stack |
| --- | --- |
| `9` | 9 |
| `3` | 9 3 |
| `/` | 3 |
| `2` | 3 2 |
| `5` | 3 2 5 |
| `*` | 3 10 |
| `+` | 13 |

Infix: `9 / 3 + 2 * 5`.

</details>

### Exercise 3: alternating numbers and operators

Write `bool well_formed(const char *infix)`, which checks that numbers and operators alternate: it starts by expecting a number or a `(`, and after a number or a `)` there must come an operator, a `)` or the end. Use it to reject `2 3 +`.

<details><summary>Show solution</summary>

```c
#include <ctype.h>
#include <stdio.h>

bool well_formed(const char *infix) {
    bool expects_operand = true;

    for (const char *p = infix; *p != '\0'; p++) {
        if (*p == ' ') {
            continue;
        }
        if (isdigit((unsigned char)*p)) {
            if (!expects_operand) {
                return false;
            }
            expects_operand = false;
        } else if (*p == '(') {
            if (!expects_operand) {
                return false;
            }
        } else if (*p == ')') {
            if (expects_operand) {
                return false;
            }
        } else {                            /* operator */
            if (expects_operand) {
                return false;
            }
            expects_operand = true;
        }
    }
    return !expects_operand;
}

int main(void) {
    const char *cases[] = {"2 + 3", "2 3 +", "(4 - 1) * 2", "2 +", "2 (3)"};
    for (int i = 0; i < 5; i++) {
        printf("%-12s %s\n", cases[i], well_formed(cases[i]) ? "good" : "bad");
    }
    return 0;
}
```

Output:

```text
2 + 3        good
2 3 +        bad
(4 - 1) * 2  good
2 +          bad
2 (3)        bad
```

A single flag is enough to remember what is needed from the past. The number of parentheses is still checked by `to_postfix`.

</details>

### Exercise 4: counting operations

In the tree of an expression, what do the internal nodes count? Write `int operations(const Node *n)` and say how many there are in `(1 + 2) * (3 + 4) - 5`.

<details><summary>Show solution</summary>

Each internal node is an operator, so they count the operations that are performed.

```c
int operations(const Node *n) {
    if (n->left == NULL) {
        return 0;                           /* a number does not operate */
    }
    return 1 + operations(n->left) + operations(n->right);
}
```

In `(1 + 2) * (3 + 4) - 5` there are 4 operations and 5 numbers. With two-operand operators, there is always one more number than operations.

</details>
