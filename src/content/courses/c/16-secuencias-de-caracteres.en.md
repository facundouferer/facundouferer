---
title: 'Character Sequences'
course: 'c'
slug: 'secuencias-de-caracteres'
description: 'Process a text character by character with getchar: detect the end, count by condition, recognize words with a flag and build numbers from their digits.'
order: 16
lang: 'en'
published: true
---

A text can be very long, but you do not need to store it to process it. It is enough to look at it **one character at a time**, as if it went past a small window, and remember only what is necessary. That idea is enough to count words, look for patterns and check data.

It is also one of the best workouts in algorithmic thinking: it forces you to decide which information from the past you need to make a decision in the present.

## Objectives

- Traverse a sequence of characters with `getchar` until its end.
- Count characters that meet a condition.
- Use a **flag** to know whether you are inside or outside a word.
- Process a text word by word.
- Remember the previous character and build numbers from their digits.
- Test an algorithm with the cases that usually fail.

**Prerequisites:** `estrategias-de-resolucion-de-problemas` (pseudocode and desk check), `entrada-y-salida` (`getchar` and `EOF`), `sentencia-while`, `sentencia-switch-y-bloques-de-codigo` and `programacion-esquematica-y-sentencias-anidadas`.

## What a sequence is

A **sequence** is a series of elements with an order, traversed from the first to the last. It has three features:

- you only see **one element at a time**: the current one
- you **always move forward**; what has gone by cannot be read again
- it has an **end** that you must be able to recognize

In a line of text typed on the keyboard, the elements are the characters and the end is the newline, `'\n'`. When the input finishes earlier (for example, when reading a redirected file), `getchar` returns `EOF`.

```text
 t   h   e       s   u   n  \n
         ^
         current
```

### Why the variable is an `int`

`getchar` returns an `int`, not a `char`. It must be able to return any character **and also** `EOF`, a negative value that is not a character. If you store the result in a `char`, depending on the platform the program may mistake a character for `EOF` or never recognize the end.

## The traversal scheme

All the algorithms in this lesson have the same shape:

```text
read c
while c is not the end
    process c
    read c
```

It is the sentinel reading scheme you already know: you read once before the loop and again at the end of each pass. The condition is evaluated **before** processing the character, so the end is never processed as if it were data.

The simplest program counts the characters in a line:

```c
#include <stdio.h>

int main(void) {
    int count = 0;

    printf("Text: ");
    int c = getchar();
    while (c != '\n' && c != EOF) {
        count++;
        c = getchar();
    }

    printf("Characters: %d\n", count);
    return 0;
}
```

With `the sun` it shows `Characters: 7`: the space is a character too. With an empty line it shows `0`, because the condition is false from the start.

In the lesson `entrada-y-salida` you saw a shorter form, with the read inside the condition: `while ((c = getchar()) != '\n' && c != EOF)`. It does the same. Here we use the long form because it shows the scheme better.

> **Careful:** in UTF-8, an accented letter or an `ñ` takes up **two** C characters. To test the programs in this lesson, type text without accents.

## Counting by a condition

**Problem:** count how many vowels and how many digits there are in a line.

**Strategy:** the same traversal; the only thing that changes is "process `c`", which now classifies the character.

```c
#include <stdio.h>

int main(void) {
    int vowels = 0;
    int digits = 0;

    printf("Text: ");
    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c >= '0' && c <= '9') {
            digits++;
        } else {
            switch (c) {
                case 'a': case 'e': case 'i': case 'o': case 'u':
                case 'A': case 'E': case 'I': case 'O': case 'U':
                    vowels++;
                    break;
                default:
                    break;
            }
        }
        c = getchar();
    }

    printf("Vowels: %d, digits: %d\n", vowels, digits);
    return 0;
}
```

With `Room 12 on floor 3` it shows `Vowels: 5, digits: 3`.

The standard guarantees that the characters from `'0'` to `'9'` are consecutive, so `c >= '0' && c <= '9'` is always correct. It does not guarantee the same for letters. The `<ctype.h>` library, which you will see in the lesson `biblioteca-estandar-y-errores`, has functions to classify characters.

## Counting words with a flag

**Problem:** count the words in a line. A **word** is a group of consecutive characters without spaces.

The first idea is usually to count the spaces and add 1. A desk check rules it out quickly:

| Text | Spaces + 1 | Words |
| --- | --- | --- |
| `the sun` | 2 | 2 |
| `the   sun` | 4 | 2 |
| ` the sun ` | 4 | 2 |
| (empty) | 1 | 0 |

**Strategy:** do not count spaces but **word starts**. A word starts when the current character is not a space and **we were outside** a word before. Only one thing from the past has to be remembered: whether we are inside or outside. That logical variable is called a **flag**.

```text
words ← 0
in_word ← false
read c
while c is not the end
    if c is a space
        in_word ← false
    else
        if not in_word
            words ← words + 1
            in_word ← true
    read c
show words
```

Desk check with `my  sun`, which has two spaces:

| `c` | space? | `in_word` before | `words` | `in_word` after |
| --- | --- | --- | --- | --- |
| `m` | no | false | 1 | true |
| `y` | no | true | 1 | true |
| space | yes | true | 1 | false |
| space | yes | false | 1 | false |
| `s` | no | false | 2 | true |
| `u` | no | true | 2 | true |
| `n` | no | true | 2 | true |

The second space changes nothing: we were already outside. And only `m` and `s`, the starts, add up.

```c
#include <stdio.h>

int main(void) {
    int words = 0;
    bool in_word = false;

    printf("Text: ");
    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c == ' ' || c == '\t') {
            in_word = false;
        } else if (!in_word) {
            words++;
            in_word = true;
        }
        c = getchar();
    }

    printf("Words: %d\n", words);
    return 0;
}
```

> **Modern C (C23):** `bool`, `true` and `false` are keywords. **Basic C:** in C99 and C17, this program needs `#include <stdbool.h>`.

## Processing word by word

When something has to be done with each **whole** word, such as measuring it, another strategy works better: split the traversal into two alternating subproblems.

```text
read c
while c is not the end
    skip the spaces
    if c is not the end
        process a whole word
```

"Skip the spaces" and "process a word" are two inner loops. Both move forward over the **same** sequence: each one starts where the other finished.

**Problem:** report the length of the longest word.

```c
#include <stdio.h>

int main(void) {
    int longest = 0;

    printf("Text: ");
    int c = getchar();
    while (c != '\n' && c != EOF) {
        while (c == ' ') {
            c = getchar();
        }

        int length = 0;
        while (c != ' ' && c != '\n' && c != EOF) {
            length++;
            c = getchar();
        }

        if (length > longest) {
            longest = length;
        }
    }

    printf("The longest word has %d letters\n", longest);
    return 0;
}
```

With `today we program in C` it shows `The longest word has 7 letters`.

Three details to check carefully:

- The word loop **also asks about the end**. If the line does not end in a space, the last word is cut by `'\n'`. Without that condition, the loop would run past it.
- `length` is declared **inside** the outer loop: it goes back to 0 with each word.
- If the line ends in spaces, the last pass leaves `length` at 0. That does not affect the maximum, but if you were counting words you would have to check `length > 0`.

Although there are nested loops, each character is read **only once**. The work is proportional to the length of the text, not to its square.

## Remembering the previous character

Some questions can only be answered one step later. How many words **end** in `s`? When you see the `s` you do not know yet whether the word has ended. You know when you see the next character.

**Strategy:** keep the previous character.

```c
#include <stdio.h>

int main(void) {
    int ending_in_s = 0;
    int previous = ' ';

    printf("Text: ");
    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c == ' ' && previous == 's') {
            ending_in_s++;
        }
        previous = c;
        c = getchar();
    }
    if (previous == 's') {
        ending_in_s++;
    }

    printf("Ending in s: %d\n", ending_in_s);
    return 0;
}
```

With `cats like boxes and naps` it shows `Ending in s: 3`.

The `if` after the loop deals with the **last word**, which has no space after it. Forgetting the last group is the classic mistake in this kind of problem, and it will show up again when you work with grouped data. The variable `previous` starts as `' '`, as if there were a space before the text: that way an empty line adds nothing.

## Building a number from its digits

The character `'7'` is not the number 7: it is a code. Since the digits are consecutive, `c - '0'` gives its value: `'7' - '0'` is `7`.

To build a number with several digits, each new digit pushes the previous ones one position to the left, that is, it multiplies them by 10:

| `c` | `number * 10 + (c - '0')` | `number` |
| --- | --- | --- |
| `4` | 0 × 10 + 4 | 4 |
| `0` | 4 × 10 + 0 | 40 |
| `7` | 40 × 10 + 7 | 407 |

**Problem:** add up all the numbers that appear in a line.

```c
#include <stdio.h>

int main(void) {
    int sum = 0;

    printf("Text: ");
    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c >= '0' && c <= '9') {
            int number = 0;
            while (c >= '0' && c <= '9') {
                number = number * 10 + (c - '0');
                c = getchar();
            }
            sum = sum + number;
        } else {
            c = getchar();
        }
    }

    printf("Sum: %d\n", sum);
    return 0;
}
```

With `2 kilos at 350 and 10 bags` it shows `Sum: 362`.

Notice the `else`: the inner loop has already left in `c` the first character that is not a digit. If another one were then read unconditionally, that character would be lost. With very large numbers, `number` could overflow the range of `int`; a real program would have to check for it.

## Choosing the test cases

Algorithms on sequences almost always fail in the same places. Test each program with:

| Case | Example |
| --- | --- |
| empty sequence | just Enter |
| a single element | `a` |
| spaces at the beginning | `  hello` |
| spaces at the end | `hello  ` |
| several spaces in a row | `hello   world` |
| only spaces | `    ` |

## The cost

All the programs in the lesson read each character once and keep a few variables. With a text ten times longer they take ten times as long, but they use **the same memory**. That is why this technique works even for texts that would not fit in memory.

It has a limit: since you cannot go back, it does not work for problems that need the whole text, for example showing it reversed. For that you have to store it, and you will do so with arrays and strings in module 4.

## Common mistakes

- **Storing `getchar()` in a `char`.** Use `int`, so that `EOF` can be told apart.
- **Forgetting `EOF` in the condition.** If the input ends without `'\n'`, the loop never finishes.
- **Forgetting the next read.** Every path through the loop must move forward exactly once.
- **Moving forward too much.** After an inner loop, `c` already holds a character that has not been processed.
- **Counting spaces instead of words.** It fails with double spaces and with the empty line.
- **Forgetting the last group**, the one that finishes with the end of the sequence and not with a space.
- **Mixing up `'0'` and `0`.** The first is a character; the second, a number.

## Summary

- A sequence is traversed forward, one element at a time, until a recognizable end.
- The scheme is: read, and while it is not the end, process and read again.
- `getchar` returns `int` so that it can report `EOF`.
- A **flag** remembers which situation you are in; it is used to count word starts.
- To process whole words, two loops alternate: skip spaces and go through the word.
- The previous character lets you detect endings; do not forget the last group.
- `c - '0'` is the value of a digit, and `number * 10 + digit` builds the number.
- The cost is proportional to the length, with constant memory.

## Practice exercises

### Exercise 1: count a letter

Write a program that counts how many times the letter `a`, uppercase or lowercase, appears in a line. With `Ana ate a banana` it must show `Letters a: 7`.

<details><summary>Show solution</summary>

```c
#include <stdio.h>

int main(void) {
    int count = 0;

    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c == 'a' || c == 'A') {
            count++;
        }
        c = getchar();
    }

    printf("Letters a: %d\n", count);
    return 0;
}
```

It is the traversal scheme, and only the counting condition changes.

</details>

### Exercise 2: words that start with a vowel

Count the words that start with a lowercase vowel. Write the pseudocode first. With `our old cat eats an apple` it must show `Starting with a vowel: 5`.

<details><summary>Show solution</summary>

```text
count ← 0
in_word ← false
read c
while c is not the end
    if c is a space
        in_word ← false
    else
        if not in_word
            in_word ← true
            if c is a vowel
                count ← count + 1
    read c
show count
```

```c
#include <stdio.h>

int main(void) {
    int count = 0;
    bool in_word = false;

    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c == ' ') {
            in_word = false;
        } else if (!in_word) {
            in_word = true;
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                count++;
            }
        }
        c = getchar();
    }

    printf("Starting with a vowel: %d\n", count);
    return 0;
}
```

The vowel is checked only at the start of the word, when the flag changes.

</details>

### Exercise 3: balanced parentheses

Determine whether the parentheses in an expression are balanced: each `)` closes an earlier `(` and none is left open. `(a + b) * (c - d)` is balanced; `(a + b` and `)a(` are not.

<details><summary>Show solution</summary>

**Strategy:** count how many parentheses are open at each moment. If the count drops below 0, one was closed that did not exist. At the end it must be 0.

```c
#include <stdio.h>

int main(void) {
    int open = 0;
    bool valid = true;

    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c == '(') {
            open++;
        } else if (c == ')') {
            open--;
            if (open < 0) {
                valid = false;
            }
        }
        c = getchar();
    }

    if (valid && open == 0) {
        printf("Balanced\n");
    } else {
        printf("Not balanced\n");
    }
    return 0;
}
```

Comparing only the amounts is not enough: `)a(` has one of each and is wrong. The flag `valid` remembers that at some point the count was negative.

</details>

### Exercise 4: find the mistakes

This program should count the words in a line, but it has two mistakes. Desk-check it with `me` and find them.

```c
int words = 0;
char c = getchar();
while (c != '\n') {
    if (c == ' ') {
        words++;
    }
    c = getchar();
}
printf("%d\n", words);
```

<details><summary>Show solution</summary>

With `me` there is no space and it shows `0`, when there is one word.

1. It counts spaces, not words. It misses the last word and fails with double spaces. Starts have to be counted with a flag.
2. `c` is a `char` and `EOF` is not checked. If the input ends without a newline, the loop never finishes. `c` has to be an `int` and the condition, `c != '\n' && c != EOF`.

</details>

### Exercise 5: the largest number

Show the largest number that appears in a line, or `No numbers` if there is none. With `on may 15 of 1810 at 9` it must show `Largest: 1810`.

<details><summary>Show solution</summary>

```c
#include <stdio.h>

int main(void) {
    int largest = 0;
    bool found = false;

    int c = getchar();
    while (c != '\n' && c != EOF) {
        if (c >= '0' && c <= '9') {
            int number = 0;
            while (c >= '0' && c <= '9') {
                number = number * 10 + (c - '0');
                c = getchar();
            }
            if (!found || number > largest) {
                largest = number;
            }
            found = true;
        } else {
            c = getchar();
        }
    }

    if (found) {
        printf("Largest: %d\n", largest);
    } else {
        printf("No numbers\n");
    }
    return 0;
}
```

The flag `found` tells "there are no numbers" apart from "the largest is 0".

</details>
