---
title: 'Operators and input'
course: 'csharp'
slug: 'operadores-y-entrada-de-datos'
description: 'Calculate and compare with C# operators, respect their precedence, and read keyboard data with ReadLine, Parse and TryParse.'
order: 3
lang: 'en'
published: true
---

In [the previous lesson](/en/courses/csharp/variables-y-tipos) you stored data written in the code itself. What makes a program interactive is still missing: **asking** the user for data and **operating** on it.

## Objectives

- Use arithmetic, assignment, comparison and logical operators.
- Predict integer division and remainder.
- Control precedence with parentheses.
- Read text with `Console.ReadLine`.
- Turn that text into numbers with `Parse` and `TryParse`.

## Arithmetic

The operators are `+`, `-`, `*`, `/` and `%` (remainder of the division). When both operands are integers, `/` performs **integer division**:

```csharp
int a = 17;
int b = 5;

Console.WriteLine(a + b);
Console.WriteLine(a - b);
Console.WriteLine(a * b);
Console.WriteLine(a / b);
Console.WriteLine(a % b);
Console.WriteLine((double)a / b);
```

Output:

```text
22
12
85
3
2
3.4
```

A single `double` operand is enough to get decimals. The remainder is useful, for example, to know whether a number is even (`n % 2` is `0`) or to split minutes and seconds.

With strings, `+` joins texts: `"Hel" + "lo"` produces `"Hello"`.

## Compound assignment, increment and limits

`total += 5` is the same as `total = total + 5`; there are also `-=`, `*=`, `/=` and `%=`. `++` and `--` add or subtract one.

```csharp
int points = 10;
points += 5;
points *= 2;
points++;
Console.WriteLine(points);

int maximum = int.MaxValue;
maximum++;
Console.WriteLine(maximum);
```

Output:

```text
31
-2147483648
```

The second output shows an **overflow**: going past the maximum wraps around without warning. If numbers can be large, use `long`; `decimal`, in contrast, stops the program with an error when it overflows.

## Comparing and combining

Comparisons (`==`, `!=`, `<`, `>`, `<=`, `>=`) produce a `bool`. Logical operators combine boolean values:

- `&&` (and): true if both are.
- `||` (or): true if at least one is.
- `!` (not): inverts the value.

```csharp
int age = 20;
bool hasTicket = false;

Console.WriteLine(age >= 18);
Console.WriteLine(age >= 18 && hasTicket);
Console.WriteLine(age >= 18 || hasTicket);
Console.WriteLine(!hasTicket);
```

Output:

```text
True
False
True
True
```

`&&` and `||` **short-circuit**: if the first operand already decides the result, the second one is not evaluated. So `divisor != 0 && 10 / divisor > 1` never divides by zero.

## Precedence

`*`, `/` and `%` are resolved before `+` and `-`; comparisons come next, then `&&` and finally `||`. When in doubt, use parentheses:

```csharp
Console.WriteLine(2 + 3 * 4);
Console.WriteLine((2 + 3) * 4);
```

Output:

```text
14
20
```

## Reading from the keyboard

`Console.ReadLine()` waits for a line to be typed and returns it as text. Its type is `string?`: the `?` means there may be no text (`null`), for instance if the input is closed. With `??` you give a fallback value: `?? ""` uses an empty string in that case. Nullability is studied in depth in the lesson "Exceptions and nullability".

<!-- check: stdin "Lucy\n" -->

```csharp
Console.Write("What is your name? ");
string name = Console.ReadLine() ?? "";
Console.WriteLine($"Hello, {name}.");
```

Output:

```text
What is your name? Hello, Lucy.
```

The output does not show what was typed because the examples run with redirected input; in your terminal you will see your text and the line break.

## Turning text into numbers

`int.Parse` and `decimal.Parse` convert a string. If the text is not a valid number, the program stops with an error:

<!-- check: stdin "3\n2.50\n" -->

```csharp
int quantity = int.Parse(Console.ReadLine() ?? "0");
decimal price = decimal.Parse(Console.ReadLine() ?? "0");

Console.WriteLine($"Total: {quantity * price:F2}");
```

Output:

```text
Total: 7.50
```

Since number formats depend on the culture, on a computer with a decimal comma you would have to type `2,50`.

For input that may be wrong, use `TryParse`. It returns `true` or `false` depending on whether the conversion worked, and hands you the number through a parameter marked with `out`: a variable that the method itself fills in. If it fails, the variable holds `0`. It does not stop the program.

<!-- check: stdin "abc\n" -->

```csharp
string text = Console.ReadLine() ?? "";
bool isNumber = int.TryParse(text, out int number);

Console.WriteLine($"Conversion succeeded: {isNumber}");
Console.WriteLine($"Value obtained: {number}");
```

Output:

```text
Conversion succeeded: False
Value obtained: 0
```

In the next lesson you will use that `bool` to decide what to do.

## Common mistakes

- **Expecting decimals from integer division.** `7 / 2` is `3`; `7 / 2.0` is `3.5`.
- **Confusing `=` with `==`.** The first assigns; the second compares.
- **Adding inputs without converting them.** `"2" + "3"` produces `"23"`.
- **Using `Parse` on unchecked data.** Prefer `TryParse`.
- **Dividing an integer by zero.** The program stops with an error.

## Summary

- Division between integers drops the decimal part; `%` gives the remainder.
- Comparisons produce `bool` and `&&`/`||` short-circuit.
- Parentheses make the evaluation order visible.
- `ReadLine` returns `string?`; `?? ""` covers the missing text.
- `TryParse` tells you whether the conversion worked.

## Practice exercises

### Exercise 1: seconds to minutes

Read a number of seconds and print how many minutes and seconds it represents.

<details><summary>Show solution</summary>

<!-- check: stdin "200\n" -->

```csharp
int total = int.Parse(Console.ReadLine() ?? "0");
int minutes = total / 60;
int seconds = total % 60;

Console.WriteLine($"{minutes} min {seconds} s");
```

Output:

```text
3 min 20 s
```

</details>

### Exercise 2: discounted price

Read a price and a discount percentage and print the final price with two decimals.

<details><summary>Show solution</summary>

<!-- check: stdin "80\n15\n" -->

```csharp
decimal price = decimal.Parse(Console.ReadLine() ?? "0");
decimal percentage = decimal.Parse(Console.ReadLine() ?? "0");
decimal final = price - price * percentage / 100m;

Console.WriteLine($"Final price: {final:F2}");
```

Output:

```text
Final price: 68.00
```

</details>

### Exercise 3: is it in the interval?

Read an integer and print whether it is a valid number and whether it is also between 1 and 10, without using decision structures.

<details><summary>Show solution</summary>

<!-- check: stdin "7\n" -->

```csharp
bool valid = int.TryParse(Console.ReadLine(), out int n);
bool inRange = valid && n >= 1 && n <= 10;

Console.WriteLine($"Valid: {valid}");
Console.WriteLine($"In range: {inRange}");
```

Output:

```text
Valid: True
In range: True
```

`TryParse` directly accepts the `string?` from `ReadLine`: if it is `null`, it returns `false`.

</details>
