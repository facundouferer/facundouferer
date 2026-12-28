---
title: 'Arrays and strings'
course: 'csharp'
slug: 'arreglos-y-cadenas'
description: 'Store many values in arrays, use indexes, ranges and matrices, and process text with string methods and StringBuilder.'
order: 7
lang: 'en'
published: true
---

In [the previous lesson](/en/courses/csharp/metodos) you organized logic into methods. Now the problem is data: storing the grades of thirty people in thirty variables makes no sense. An **array** groups values of the same type under one name, and strings are in turn sequences of characters.

## Objectives

- Create, read and modify arrays.
- Traverse and sort them.
- Use indexes from the end and ranges.
- Work with two-dimensional arrays.
- Process strings and build text with `StringBuilder`.

## Creating and accessing

Indexes start at `0`. You can give the values between brackets or state only the size:

```csharp
int[] grades = [8, 6, 10, 7];
string[] names = new string[3];
names[0] = "Anna";

Console.WriteLine(grades[0]);
Console.WriteLine(grades[^1]);
Console.WriteLine(grades.Length);
Console.WriteLine(names[0]);
```

Output:

```text
8
7
4
Anna
```

`^1` is the last element, `^2` the one before it. The size of an array **does not change** after creation. An index out of range stops the program with an error (`IndexOutOfRangeException`). When created with `new`, numbers hold `0` and `bool` values hold `false`; in an array of references such as `string[]`, unassigned positions do not contain text yet, so assign them before reading them.

## Traversing, sorting and copying

```csharp
int[] temperatures = [21, 18, 25, 19, 23];
int sum = 0;

foreach (int t in temperatures)
{
    sum += t;
}
Console.WriteLine($"Average: {(double)sum / temperatures.Length:F1}");

int[] copy = temperatures[..];
Array.Sort(copy);
Console.WriteLine(string.Join(", ", copy));
Console.WriteLine(string.Join(", ", copy[..3]));
Console.WriteLine(Array.IndexOf(temperatures, 25));
```

Output:

```text
Average: 21.2
18, 19, 21, 23, 25
18, 19, 21
2
```

A **range** such as `copy[..3]` creates a new array with that slice; the end is not included.

## Arrays and references

An array variable holds a **reference** to the array, not a copy. If you assign it to another variable or pass it to a method, both see the same elements:

```csharp
void DoubleAll(int[] values)
{
    for (int i = 0; i < values.Length; i++)
    {
        values[i] *= 2;
    }
}

int[] data = [1, 2, 3];
DoubleAll(data);
Console.WriteLine(string.Join(" ", data));
```

Output:

```text
2 4 6
```

## Matrices

A two-dimensional array is declared with a comma. `GetLength` gives the size of each dimension:

```csharp
int[,] board = { { 1, 2, 3 }, { 4, 5, 6 } };

for (int row = 0; row < board.GetLength(0); row++)
{
    for (int col = 0; col < board.GetLength(1); col++)
    {
        Console.Write($"{board[row, col]} ");
    }
    Console.WriteLine();
}
```

Output:

```text
1 2 3 
4 5 6 
```

## Strings

A `string` has `Length`, supports indexes and offers many methods. It is **immutable**: each method returns a new string.

```csharp
string sentence = "  Learning C# is fun  ";
string clean = sentence.Trim();
string[] words = clean.Split(' ');

Console.WriteLine(clean.ToUpper());
Console.WriteLine(clean.Contains("C#"));
Console.WriteLine(clean.Replace("fun", "useful"));
Console.WriteLine(words.Length);
Console.WriteLine($"{clean[0]} {clean[^1]}");
Console.WriteLine(string.Join("-", words));
```

Output:

```text
LEARNING C# IS FUN
True
Learning C# is useful
4
L n
Learning-C#-is-fun
```

`==` compares the contents and is case sensitive. To ignore case, use `string.Equals(a, b, StringComparison.OrdinalIgnoreCase)`.

## `StringBuilder`

Concatenating inside a large loop creates many intermediate strings. `StringBuilder` accumulates text in a buffer:

```csharp
using System.Text;

var builder = new StringBuilder();
for (int i = 1; i <= 5; i++)
{
    builder.Append(i).Append(';');
}
Console.WriteLine(builder.ToString());
```

Output:

```text
1;2;3;4;5;
```

`new` creates an object; you will study it in the next lesson.

## When to use indexes

`foreach` is simpler, but you need a `for` when the position matters, when you modify elements or when you walk two related arrays at once:

```csharp
string[] products = ["bread", "milk", "coffee"];
int[] prices = [2, 3, 8];

for (int i = 0; i < products.Length; i++)
{
    Console.WriteLine($"{i + 1}. {products[i]}: {prices[i]}");
}

Array.Reverse(products);
Console.WriteLine(string.Join(", ", products));
```

Output:

```text
1. bread: 2
2. milk: 3
3. coffee: 8
coffee, milk, bread
```

`Array.Reverse` reverses the same array and `Array.Sort` sorts it: both modify it. Notice that here, after reversing `products`, the order no longer matches `prices`. Parallel arrays are fragile; in the next stage of the course you will group each product with its price in a single object.

## Common mistakes

- **Using `i <= array.Length`:** the last valid index is `Length - 1`.
- **Believing `copy = original` duplicates the data.** Use `original[..]` or `Array.Copy`.
- **Ignoring the result of `ToUpper` or `Replace`:** the original string does not change.
- **Confusing `Length` with `GetLength`** in a matrix: `Length` counts all elements.
- **Trying to add elements:** the size is fixed; lists come later.

## Summary

- Arrays have a fixed size and start at `0`.
- `^1` counts from the end and `a[1..3]` copies a slice.
- An array variable holds a reference.
- Strings are immutable.
- `StringBuilder` is a good choice for building text in loops.

## Practice exercises

### Exercise 1: maximum and minimum

Print the smallest and the largest of `[14, 3, 27, 9]` without sorting the array.

<details><summary>Show solution</summary>

```csharp
int[] data = [14, 3, 27, 9];
int minimum = data[0];
int maximum = data[0];

foreach (int d in data)
{
    if (d < minimum)
    {
        minimum = d;
    }
    if (d > maximum)
    {
        maximum = d;
    }
}

Console.WriteLine($"{minimum} {maximum}");
```

Output:

```text
3 27
```

</details>

### Exercise 2: palindrome

Check whether `"Racecar"` reads the same backwards, ignoring case.

<details><summary>Show solution</summary>

```csharp
string text = "Racecar".ToLower();
bool isPalindrome = true;

for (int i = 0; i < text.Length / 2; i++)
{
    if (text[i] != text[^(i + 1)])
    {
        isPalindrome = false;
        break;
    }
}

Console.WriteLine(isPalindrome);
```

Output:

```text
True
```

</details>

### Exercise 3: count long words

Count how many words in a sentence have more than four letters.

<details><summary>Show solution</summary>

```csharp
string sentence = "clear code really helps the whole team";
int longWords = 0;

foreach (string word in sentence.Split(' '))
{
    if (word.Length > 4)
    {
        longWords++;
    }
}

Console.WriteLine(longWords);
```

Output:

```text
4
```

</details>
