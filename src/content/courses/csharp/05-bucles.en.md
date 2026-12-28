---
title: 'Loops'
course: 'csharp'
slug: 'bucles'
description: 'Repeat statements with while, do while, for and foreach, control the flow with break and continue, and avoid infinite loops.'
order: 5
lang: 'en'
published: true
---

In [the previous lesson](/en/courses/csharp/condicionales-y-switch) your program learned to choose a path. It still cannot **repeat**: printing a hundred lines would take a hundred statements. Loops solve that.

## Objectives

- Repeat with `while` and `do while`.
- Count with `for`.
- Walk through the characters of a text with `foreach`.
- Accumulate results and nest loops.
- Stop or skip iterations with `break` and `continue`.

## `while`

It repeats while the condition is true. It checks it **before** each iteration, so it may never run:

```csharp
int counter = 1;

while (counter <= 3)
{
    Console.WriteLine($"Round {counter}");
    counter++;
}
```

Output:

```text
Round 1
Round 2
Round 3
```

Something inside the loop must move the condition towards `false`. If you forget `counter++`, the program never ends; in the terminal you stop it with `Ctrl+C`.

## `do while`

It checks the condition **afterwards**, so it runs at least once. It is a natural fit for asking for data until it is valid:

<!-- check: stdin "abc\n-5\n8\n" -->

```csharp
int age;
bool valid;

do
{
    Console.WriteLine("Age:");
    valid = int.TryParse(Console.ReadLine(), out age) && age > 0;
}
while (!valid);

Console.WriteLine($"Registered age: {age}");
```

Output:

```text
Age:
Age:
Age:
Registered age: 8
```

## `for`

It gathers the start, the condition and the step in one line. Use it when you are counting:

```csharp
int sum = 0;

for (int i = 1; i <= 5; i++)
{
    sum += i;
}

Console.WriteLine($"Sum: {sum}");

for (int i = 10; i > 0; i -= 3)
{
    Console.Write($"{i} ");
}
Console.WriteLine();
```

Output:

```text
Sum: 15
10 7 4 1 
```

The variable `i` exists only inside its loop. `sum` is an **accumulator**: it is initialized before the loop and updated on each iteration.

## `foreach`

It visits the elements of a sequence one by one without handling indexes. A string is a sequence of `char`:

```csharp
string word = "program";
int vowels = 0;

foreach (char letter in word)
{
    if (letter == 'a' || letter == 'e' || letter == 'i' || letter == 'o' || letter == 'u')
    {
        vowels++;
    }
}

Console.WriteLine($"Vowels: {vowels}");
```

Output:

```text
Vowels: 2
```

The `foreach` variable is read-only. In the arrays lesson you will use it with collections of data.

## `break` and `continue`

`continue` jumps to the next iteration; `break` leaves the loop:

```csharp
for (int n = 1; n <= 20; n++)
{
    if (n % 2 == 0)
    {
        continue;
    }
    if (n > 7)
    {
        break;
    }
    Console.WriteLine(n);
}
```

Output:

```text
1
3
5
7
```

## Nested loops

A loop can contain another one. The inner loop completes all its iterations for each iteration of the outer one:

```csharp
for (int row = 1; row <= 3; row++)
{
    for (int column = 1; column <= row; column++)
    {
        Console.Write('*');
    }
    Console.WriteLine();
}
```

Output:

```text
*
**
***
```

A `break` inside the inner loop only leaves that loop.

## Choosing and tracing a loop

Sometimes you do not know how many iterations there will be, but you do know when to stop. This loop splits a number into digits: `% 10` gets the last one and `/= 10` removes it.

```csharp
int number = 4825;
int sum = 0;

while (number > 0)
{
    int digit = number % 10;
    sum += digit;
    Console.WriteLine($"{digit} -> {sum}");
    number /= 10;
}
```

Output:

```text
5 -> 5
2 -> 7
8 -> 15
4 -> 19
```

To understand a loop, write down in a table the value of each variable at the end of every iteration, as `Console.WriteLine` does here. It is the fastest way to find an off-by-one error.

As a guide for choosing:

| Situation | Loop |
| --- | --- |
| You know the number of iterations | `for` |
| You repeat while something holds | `while` |
| The body must run at least once | `do while` |
| You visit every element of a sequence | `foreach` |

All of them can express the same thing; pick the one that makes the intent most obvious. Always think about edge cases: what happens if the condition is false from the start? With `number` equal to `0`, this loop is skipped and the sum stays at `0`, which is the right result.

## Common mistakes

- **Infinite loops** caused by never changing the variable in the condition.
- **Off-by-one errors** (`<` versus `<=`): check the first and last iterations.
- **Declaring the accumulator inside the loop**, which resets it on every iteration.
- **Putting `;` after the `for`:** the body is empty.
- **Using `double` as a counter** and comparing with `==`: approximation may prevent it from ending.

## Summary

- `while` checks before; `do while` checks after.
- `for` is ideal for counting.
- `foreach` walks sequences without indexes.
- `break` leaves the loop and `continue` moves to the next iteration.
- Accumulators are declared outside the loop.

## Practice exercises

### Exercise 1: multiplication table

Print the 7 times table, from 1 to 5.

<details><summary>Show solution</summary>

```csharp
for (int i = 1; i <= 5; i++)
{
    Console.WriteLine($"7 x {i} = {7 * i}");
}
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

Read integers until you get a `0` and print the sum.

<details><summary>Show solution</summary>

<!-- check: stdin "4\n6\n10\n0\n" -->

```csharp
int sum = 0;
int number;

do
{
    int.TryParse(Console.ReadLine(), out number);
    sum += number;
}
while (number != 0);

Console.WriteLine($"Total: {sum}");
```

Output:

```text
Total: 20
```

If a line is not a number, `number` stays at `0` and the loop ends.

</details>

### Exercise 3: prime numbers

Print the prime numbers between 2 and 20.

<details><summary>Show solution</summary>

```csharp
for (int n = 2; n <= 20; n++)
{
    bool isPrime = true;
    for (int d = 2; d * d <= n; d++)
    {
        if (n % d == 0)
        {
            isPrime = false;
            break;
        }
    }
    if (isPrime)
    {
        Console.Write($"{n} ");
    }
}
Console.WriteLine();
```

Output:

```text
2 3 5 7 11 13 17 19 
```

</details>
