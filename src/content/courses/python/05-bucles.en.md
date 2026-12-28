---
title: 'Loops'
course: 'python'
slug: 'bucles'
description: 'Repeat instructions with while and for, generate sequences with range, control the flow with break and continue and accumulate results.'
order: 5
lang: 'en'
published: true
---

In the [previous lesson](/cursos/python/condicionales) your program learned to decide. Now the problem is repetition: if you want to show a hundred numbers or ask for data until it is valid, you cannot copy the same line again and again. That is what **loops** are for.

## Objectives

- Repeat a block while a condition holds with `while`.
- Walk through sequences with `for` and generate numbers with `range`.
- Walk through the characters of a string.
- Cut or skip iterations with `break` and `continue`.
- Count and accumulate results.

## while

`while` evaluates the condition before each round (**iteration**) and repeats the block while it is true.

```python
counter = 3

while counter > 0:
    print(f"{counter} left")
    counter -= 1

print("Lift off!")
```

Output:

```text
3 left
2 left
1 left
Lift off!
```

Something inside the block must move the condition towards being false. If you remove `counter -= 1`, the loop never ends. When that happens, stop the program with `Ctrl+C`.

## for and range

`for` takes the elements of a sequence, one per round. `range` generates sequences of whole numbers:

- `range(5)`: from 0 to 4.
- `range(2, 6)`: from 2 to 5.
- `range(10, 0, -3)`: starts at 10 and subtracts 3.

The final limit is **never included**.

```python
for number in range(1, 5):
    print(f"{number} squared is {number ** 2}")

for number in range(10, 0, -3):
    print(number, end=" ")
print()
```

Output:

```text
1 squared is 1
2 squared is 4
3 squared is 9
4 squared is 16
10 7 4 1
```

You can also walk through a string character by character:

```python
for letter in "sun":
    print(letter.upper())
```

Output:

```text
S
U
N
```

`upper` returns the upper case version of the string. Use `for` when you know what you are going through and `while` when you depend on a condition.

## Counting and accumulating

A **counter** adds one at a time and an **accumulator** keeps adding values. Both are initialized **before** the loop.

```python
text = "programming in python"
vowels = 0

for letter in text:
    if letter in "aeiou":
        vowels += 1

total = 0
for number in range(1, 101):
    total += number

print(f"Vowels: {vowels}")
print(f"Sum from 1 to 100: {total}")
```

Output:

```text
Vowels: 5
Sum from 1 to 100: 5050
```

## break and continue

`break` leaves the loop immediately and `continue` jumps to the next round.

```python
for number in range(1, 10):
    if number % 2 == 0:
        continue
    if number > 6:
        break
    print(number)
```

Output:

```text
1
3
5
```

A very common pattern is `while True` with `break` to repeat until you get an answer. If the person types `0`, `15` and `7`:

<!-- check: stdin "0\n15\n7" -->
```python
while True:
    number = int(input("Number from 1 to 10: "))
    print()
    if 1 <= number <= 10:
        break
    print("Out of range")

print(f"You chose {number}")
```

Output:

```text
Number from 1 to 10:
Out of range
Number from 1 to 10:
Out of range
Number from 1 to 10:
You chose 7
```

## Nested loops and else

A loop inside another one runs completely on each round of the outer loop.

```python
for row in range(1, 4):
    for column in range(1, 4):
        print(f"{row * column:3}", end="")
    print()
```

Output:

```text
  1  2  3
  2  4  6
  3  6  9
```

The `:3` reserves three spaces for each number and aligns the table. A `break` only leaves the innermost loop.

A loop can have an `else`, which runs if it finished **without** going through `break`:

```python
number = 13

for divisor in range(2, number):
    if number % divisor == 0:
        print(f"{number} is not prime")
        break
else:
    print(f"{number} is prime")
```

Output:

```text
13 is prime
```

## Common mistakes

- **Forgetting to update the `while` variable:** the loop is infinite.
- **Expecting `range(1, 10)` to include 10:** it goes up to 9.
- **Initializing the accumulator inside the loop:** it resets on every round.
- **Indenting the last line wrongly:** with one level too many it repeats on every round.
- **Using `range` to walk a string** when `for letter in text` is clearer.

## Summary

- `while` repeats while the condition is true; `for` walks through a sequence.
- `range(start, stop, step)` generates whole numbers and excludes the end.
- `break` cuts the loop and `continue` jumps to the next round.
- Counters and accumulators are initialized before repeating.
- The `else` of a loop runs if there was no `break`.

In the next lesson, **Lists and tuples**, you will store many values in a single variable.

## Practice exercises

### Exercise 1: times table

Show the 7 times table from 1 to 5.

<details><summary>Show solution</summary>

```python
for factor in range(1, 6):
    print(f"7 x {factor} = {7 * factor}")
```

Output:

```text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
```

</details>

### Exercise 2: add until zero

Ask for numbers and add them until `0` is typed. Try `4`, `10` and `0`.

<details><summary>Show solution</summary>

<!-- check: stdin "4\n10\n0" -->
```python
total = 0

while True:
    number = int(input("Number (0 to finish): "))
    print()
    if number == 0:
        break
    total += number

print(f"Total: {total}")
```

Output:

```text
Number (0 to finish):
Number (0 to finish):
Number (0 to finish):
Total: 14
```

</details>

### Exercise 3: FizzBuzz

From 1 to 15, show `Fizz` if the number is a multiple of 3, `Buzz` if it is a multiple of 5, `FizzBuzz` if it is both, and the number otherwise.

<details><summary>Show solution</summary>

```python
for number in range(1, 16):
    if number % 15 == 0:
        print("FizzBuzz")
    elif number % 3 == 0:
        print("Fizz")
    elif number % 5 == 0:
        print("Buzz")
    else:
        print(number)
```

Output:

```text
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
```

The case of both multiples is checked first; otherwise it would never be reached.

</details>

### Exercise 4: reverse a word

Walk through `"python"` and build the word backwards with an accumulator.

<details><summary>Show solution</summary>

```python
reversed_word = ""

for letter in "python":
    reversed_word = letter + reversed_word

print(reversed_word)
```

Output:

```text
nohtyp
```

Each new letter is placed before the previous ones.

</details>
