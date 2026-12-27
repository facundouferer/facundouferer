---
title: 'Problem-Solving Strategies'
course: 'c'
slug: 'estrategias-de-resolucion-de-problemas'
description: 'Go from a problem statement to a correct algorithm: identify data, results and constraints, split the problem, write pseudocode, draw flowcharts and run a desk check.'
order: 3
lang: 'en'
published: true
---

When you face a new problem statement, the hard part is almost never C. It is something else: **where do I start?** This lesson gives you a method to answer that question the same way every time, with pencil and paper, before you open the editor.

The method has six steps, and you will use it throughout the course:

1. **Problem:** understand what is being asked.
2. **Strategy:** decide how to approach it.
3. **Pseudocode:** write the algorithm without worrying about syntax.
4. **Desk check:** run it by hand to make sure it works.
5. **C:** translate it.
6. **Cost:** ask yourself how much work it does.

## Objectives

- Read a problem statement and separate data, results and constraints.
- Split a problem into simpler subproblems.
- Write pseudocode with a clear, consistent notation.
- Read and draw flowcharts.
- Desk-check an algorithm with decisions and repetitions.
- Choose test cases that uncover mistakes.

**Prerequisites:** lesson 2 (*Sequence of Actions*: algorithm, input, processing and output, state and trace table).

In this lesson the algorithms are written in pseudocode. Only one example gets to C, with what you already know: integer variables, assignments and `printf`. Decisions and repetitions in C arrive in module 2, and by then you will only have to translate.

## Step 1: understand the problem

A statement mixes useful information with a story. The first job is to separate three things:

- **Data:** what is known at the start. What are they? How many are there? In which unit?
- **Results:** what has to be obtained and how it has to be shown.
- **Constraints:** the rules that the data and the solution must follow.

Take this statement:

> A shop gives a 10% discount on purchases of $10,000 or more. Given the total of a purchase, in whole pesos, report how much the customer has to pay.

| Part | Content |
| --- | --- |
| Data | `total`: the total of the purchase, in pesos |
| Results | `to_pay`: what the customer pays, in pesos |
| Constraints | `total` is an integer and is not negative; the discount is 10%; it applies from $10,000 **inclusive** |

Notice the word "inclusive". The statement says "$10,000 **or more**", so a purchase of exactly $10,000 gets the discount. The most common mistakes live on those edges.

### Questions to ask a statement

- Do I understand every word? Could I explain it to someone else?
- Is any data missing? Is any of it unnecessary?
- Can I solve **one concrete case by hand**? If the purchase is $12,000, the discount is $1,200 and the customer pays $10,800.
- What happens at the extremes: with zero, with one, with the exact limit?

If you cannot solve a case by hand, you cannot write the algorithm yet. Solving it shows you the steps.

## Step 2: choose a strategy

A **strategy** is a way of approaching the problem. These four are enough for most exercises:

| Strategy | Question you ask yourself |
| --- | --- |
| **Split into subproblems** | Which smaller parts can I solve separately? |
| **Start from a concrete case** | What did I do, step by step, when I solved it with numbers? |
| **Solve a simpler version first** | What would it look like with a single value? And without the hard condition? |
| **Look for a similar problem** | Have I already solved something with the same shape? |

The most important one is the first. It is known as **divide and conquer**, and it is the basis of the stepwise refinement you saw in the previous lesson: each subproblem is split again until solving it is obvious.

The discount problem splits into three:

1. get the total
2. compute the discount that applies
3. subtract and show

Only the second one has any difficulty, and now it is isolated.

## Step 3: write pseudocode

**Pseudocode** describes an algorithm with words and a fixed structure, without the rules of a programming language. There is no single official pseudocode: every book and every course uses its own. What matters is that it is **clear** and that you **always use the same one**. In this course we use these conventions:

| Action | Written as |
| --- | --- |
| Read a value | `read total` |
| Show a result | `show to_pay` |
| Store a value | `discount ← 0` |
| Decide | `if condition` … `else` … |
| Repeat while something holds | `while condition` … |
| Repeat over a range | `for i from 1 to n` … |

Two more rules:

- The arrow `←` reads "takes the value of". It is not an equality: `sum ← sum + 1` means "compute `sum + 1` and store the result in `sum`".
- **Indentation** shows which actions are inside a decision or a repetition. Whatever goes back to the previous margin is already outside.

The discount looks like this:

```text
read total
if total >= 10000
    discount ← total / 10
else
    discount ← 0
to_pay ← total - discount
show to_pay
```

`to_pay ← total - discount` is not indented: it always runs, with or without a discount.

## Flowcharts

A **flowchart** shows the same algorithm as a drawing. Each shape has a meaning:

| Shape | Meaning |
| --- | --- |
| Oval | start or end |
| Parallelogram | data input or output |
| Rectangle | an action, for example an assignment |
| Diamond | a decision, with one way out for "yes" and another for "no" |
| Arrow | what runs next |

The discount algorithm:

<svg viewBox="0 0 560 540" role="img" aria-label="Flowchart of the discount: the total is read; if it is 10000 or more the discount is a tenth of it; otherwise it is 0; then it is subtracted and the amount to pay is shown" style="display: block; width: 100%; max-width: 560px; height: auto; margin: var(--space-6) auto; font-family: var(--font-body);">
  <rect x="220" y="5" width="120" height="38" rx="19" fill="var(--color-surface)" stroke="var(--color-text)" stroke-width="2.5"/>
  <text x="280" y="29" text-anchor="middle" fill="var(--color-text)" font-size="15">Start</text>
  <path d="M280 43 V72 M274 64 L280 72 L286 64" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M199 74 H389 L361 116 H171 Z" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="280" y="100" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">read total</text>
  <path d="M280 116 V144 M274 136 L280 144 L286 136" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M280 146 L395 188 L280 230 L165 188 Z" fill="var(--color-surface)" stroke="var(--color-accent-2)" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="280" y="193" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">total &gt;= 10000?</text>
  <path d="M165 188 H120 V262 M114 254 L120 262 L126 254" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M395 188 H440 V262 M434 254 L440 262 L446 254" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="142" y="178" text-anchor="middle" fill="var(--color-text)" font-size="14">no</text>
  <text x="418" y="178" text-anchor="middle" fill="var(--color-text)" font-size="14">yes</text>
  <rect x="25" y="264" width="190" height="42" rx="10" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5"/>
  <text x="120" y="290.0" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">discount ← 0</text>
  <rect x="330" y="264" width="220" height="42" rx="10" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5"/>
  <text x="440" y="290.0" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">discount ← total / 10</text>
  <path d="M120 306 V336 H440 V306" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M280 336 V360 M274 352 L280 360 L286 352" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="145" y="362" width="270" height="42" rx="10" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5"/>
  <text x="280" y="388.0" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">to_pay ← total - discount</text>
  <path d="M280 404 V428 M274 420 L280 428 L286 420" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M199 430 H389 L361 472 H171 Z" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="280" y="456" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">show to_pay</text>
  <path d="M280 472 V496 M274 488 L280 496 L286 488" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="220" y="496" width="120" height="38" rx="19" fill="var(--color-surface)" stroke="var(--color-text)" stroke-width="2.5"/>
  <text x="280" y="520" text-anchor="middle" fill="var(--color-text)" font-size="15">End</text>
</svg>

The two branches split at the diamond and **join again** before the result is shown. It is the same idea that indentation expresses in pseudocode.

Which one is better? The flowchart helps you **see** the paths when the algorithm is short. Pseudocode takes less space, is faster to correct and looks more like the final program. That is why the rest of the course uses pseudocode.

## Step 4: the desk check

A **desk check** means running the algorithm by hand, pretending you are the computer, and writing down the values of the variables. It is the trace table from the previous lesson, used to **look for mistakes**.

The golden rule: do what the algorithm **says**, not what you wanted it to say.

For the discount we choose the cases carefully. Any single case is not enough:

| `total` | `total >= 10000`? | `discount` | `to_pay` | Why it is tested |
| --- | --- | --- | --- | --- |
| 12000 | yes | 1200 | 10800 | a case with a discount |
| 8000 | no | 0 | 8000 | a case without a discount |
| 10000 | yes | 1000 | 9000 | exactly on the limit |
| 9999 | no | 0 | 9999 | just before the limit |
| 0 | no | 0 | 0 | the smallest possible value |

If we had written `total > 10000`, the first two cases would still come out right. Only the third one uncovers the mistake. Always choose:

- at least one case for **each path** of the algorithm
- the **edges**: the limit value and the one next to it
- the **extremes**: zero, one, empty

## An algorithm that repeats

> Read the prices of the products in a purchase. The end is marked by a price of 0, which is not a product. Report how many products were bought and the total.

**Data:** an unknown number of positive integer prices and a 0 at the end. **Results:** the count and the total. **Constraints:** the 0 is not counted.

**A case by hand.** With 1200, 800, 500 and 0, what do you do? You keep two tallies: how many so far and how much they add up to. Each price updates both. That is already the strategy.

```text
count ← 0
sum ← 0
read price
while price ≠ 0
    count ← count + 1
    sum ← sum + price
    read price
show count, sum
```

In the flowchart, repeating is an arrow that **goes back** to the decision:

<svg viewBox="0 0 600 530" role="img" aria-label="Flowchart of the sum of prices: while the price read is not 0 it is counted, added and the next one is read; an arrow goes back to the decision; when it is 0 the results are shown" style="display: block; width: 100%; max-width: 600px; height: auto; margin: var(--space-6) auto; font-family: var(--font-body);">
  <rect x="140" y="5" width="120" height="38" rx="19" fill="var(--color-surface)" stroke="var(--color-text)" stroke-width="2.5"/>
  <text x="200" y="29" text-anchor="middle" fill="var(--color-text)" font-size="15">Start</text>
  <path d="M200 43 V66 M194 58 L200 66 L206 58" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="85" y="67" width="230" height="62" rx="10" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5"/>
  <text x="200" y="92.5" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">count ← 0</text>
  <text x="200" y="113.5" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">sum ← 0</text>
  <path d="M200 129 V152 M194 144 L200 152 L206 144" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M119 154 H309 L281 196 H91 Z" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="200" y="180" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">read price</text>
  <path d="M200 196 V226 M194 218 L200 226 L206 218" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M200 228 L315 270 L200 312 L85 270 Z" fill="var(--color-surface)" stroke="var(--color-accent-2)" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="200" y="275" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">price ≠ 0?</text>
  <text x="212" y="332" text-anchor="start" fill="var(--color-text)" font-size="14">yes</text>
  <path d="M200 312 V342 M194 334 L200 342 L206 334" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="75" y="343" width="250" height="62" rx="10" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5"/>
  <text x="200" y="368.5" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">count ← count + 1</text>
  <text x="200" y="389.5" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">sum ← sum + price</text>
  <path d="M200 405 V428 M194 420 L200 428 L206 420" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M119 430 H309 L281 472 H91 Z" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="200" y="456" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">read price</text>
  <path d="M200 472 V500 H34 V211 H196 M188 205 L196 211 L188 217" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="330" y="260" text-anchor="middle" fill="var(--color-text)" font-size="14">no</text>
  <path d="M315 270 H480 V320 M474 312 L480 320 L486 312" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M414 322 H574 L546 364 H386 Z" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="480" y="348" text-anchor="middle" fill="var(--color-text)" font-size="14" font-family="monospace">show both</text>
  <path d="M480 364 V398 M474 390 L480 398 L486 390" fill="none" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="420" y="398" width="120" height="38" rx="19" fill="var(--color-surface)" stroke="var(--color-text)" stroke-width="2.5"/>
  <text x="480" y="422" text-anchor="middle" fill="var(--color-text)" font-size="15">End</text>
</svg>

The desk check has one row for each time the condition is evaluated:

| `price` | `price ≠ 0`? | `count` | `sum` |
| --- | --- | --- | --- |
| 1200 | yes | 1 | 1200 |
| 800 | yes | 2 | 2000 |
| 500 | yes | 3 | 2500 |
| 0 | no | 3 | 2500 |

It shows 3 products and a total of 2500. And if nothing was bought? The first value read is 0, the condition is false right away, and 0 and 0 are shown. It works too.

Notice that you read **once before** repeating and **again at the end** of each repetition. If you forget the second read, `price` never changes and the algorithm does not end. The desk check shows it at once: the second row would be the same as the first.

## Step 5: translate into C

> A runner took 7384 seconds. Show the time in hours, minutes and seconds.

**Data:** a number of seconds. **Results:** hours, minutes and seconds. **Constraints:** minutes and seconds are less than 60.

**Strategy.** We split into subproblems: first, how many whole hours fit; with what is **left**, how many whole minutes; what is left at the end is the seconds.

```text
total ← 7384
hours ← total / 3600
rest ← total - hours * 3600
minutes ← rest / 60
seconds ← rest - minutes * 60
show hours, minutes, seconds
```

Here `/` is integer division: how many whole times one number fits into another, without decimals. In C, dividing two `int` values does exactly that.

| Step | `hours` | `rest` | `minutes` | `seconds` |
| --- | --- | --- | --- | --- |
| `hours ← 7384 / 3600` | 2 | ? | ? | ? |
| `rest ← 7384 - 2 * 3600` | 2 | 184 | ? | ? |
| `minutes ← 184 / 60` | 2 | 184 | 3 | ? |
| `seconds ← 184 - 3 * 60` | 2 | 184 | 3 | 4 |

You can verify it: 2 × 3600 + 3 × 60 + 4 = 7384. Only now do we write C, and it is a line-by-line translation:

```c
#include <stdio.h>

int main(void) {
    int total = 7384;
    int hours = total / 3600;
    int rest = total - hours * 3600;
    int minutes = rest / 60;
    int seconds = rest - minutes * 60;

    printf("%d h %d min %d s\n", hours, minutes, seconds);
    return 0;
}
```

Output:

```text
2 h 3 min 4 s
```

## Step 6: the cost

Two correct algorithms can do very different amounts of work. For now one question is enough: **if there is more data, are there more steps?**

- The discount and the conversion of seconds always take the same number of steps, whatever the value.
- The sum of prices repeats its actions once per product: with twice as many products, twice the work.

Later on, with searching and sorting, we will give this idea a name and a notation.

## Common mistakes

- **Starting with the code.** If the algorithm is not clear on paper, it will not be clear in C either.
- **Testing a single case, the easy one.** Mistakes live on the edges: the limit, zero, the empty set.
- **Reading the intention instead of the algorithm** during the desk check. Run what is written.
- **Forgetting the initial value** of a counter or a sum. They must be 0 before the repetition.
- **Forgetting to read the next value** inside a repetition. It never ends.
- **Using `←` as an equality.** It is an action that changes the state, not a statement of fact.

## Summary

- A statement is analyzed by separating **data**, **results** and **constraints**.
- Solving a concrete case by hand shows the steps of the algorithm.
- **Splitting** the problem into subproblems is the main strategy.
- **Pseudocode** uses `read`, `show`, `←`, `if`, `while` and indentation to express the structure.
- A **flowchart** shows the same algorithm with ovals, parallelograms, rectangles, diamonds and arrows.
- The **desk check** runs the algorithm by hand; it must cover each path, the edges and the extremes.
- Translating into C is the fifth step, not the first.

## Practice exercises

### Exercise 1: analyze a statement

> A parking lot charges $900 per hour. Any fraction is charged as a whole hour. Given the minutes a car stayed, report how much it has to pay.

Identify data, results and constraints. Then work out by hand how much 60, 61 and 150 minutes cost.

<details><summary>Show solution</summary>

- **Data:** the minutes, a positive integer.
- **Results:** the amount in pesos.
- **Constraints:** $900 per hour; every fraction counts as a whole hour.

| Minutes | Hours charged | Amount |
| --- | --- | --- |
| 60 | 1 | 900 |
| 61 | 2 | 1800 |
| 150 | 3 | 2700 |

The cases of 60 and 61 are the important ones: they are on both sides of the edge.

</details>

### Exercise 2: the larger of two numbers

Write the pseudocode that reads two integers and shows the larger one. Desk-check it with (3, 8), (8, 3) and (5, 5).

<details><summary>Show solution</summary>

```text
read a
read b
if a >= b
    larger ← a
else
    larger ← b
show larger
```

| `a` | `b` | `a >= b`? | `larger` |
| --- | --- | --- | --- |
| 3 | 8 | no | 8 |
| 8 | 3 | yes | 8 |
| 5 | 5 | yes | 5 |

With equal numbers, either one is the larger: the result is right through both branches.

</details>

### Exercise 3: find the mistake

This algorithm should count how many passing grades (6 or more) there are before a -1. Desk-check it with 7, 6, 4 and -1, and fix what you find.

```text
passed ← 0
read grade
while grade ≠ -1
    if grade > 6
        passed ← passed + 1
        read grade
show passed
```

<details><summary>Show solution</summary>

| `grade` | `grade ≠ -1`? | `grade > 6`? | `passed` |
| --- | --- | --- | --- |
| 7 | yes | yes | 1 |
| 6 | yes | no | 1 |
| 6 | yes | no | 1 |

There are two mistakes:

1. `grade > 6` does not count the 6. It has to be `grade >= 6`.
2. `read grade` is inside the `if`. With a grade that does not pass, the next one is not read and the algorithm **does not end**.

```text
passed ← 0
read grade
while grade ≠ -1
    if grade >= 6
        passed ← passed + 1
    read grade
show passed
```

Now it shows 2. The indentation of a single line changed the algorithm completely.

</details>

### Exercise 4: from the problem to C

A cash machine pays out an amount using as few $1000, $500 and $100 bills as possible. The amount is a multiple of 100. Solve $3800 following the steps of the method and write the program in C.

<details><summary>Show solution</summary>

**Data:** the amount. **Results:** how many bills of each value. **Constraints:** a multiple of 100; as few bills as possible.

**Strategy:** split into subproblems, starting with the largest bill, and go on with what is left.

```text
rest ← amount
of_1000 ← rest / 1000
rest ← rest - of_1000 * 1000
of_500 ← rest / 500
rest ← rest - of_500 * 500
of_100 ← rest / 100
show of_1000, of_500, of_100
```

Desk check with 3800: `of_1000 = 3`, `rest = 800`, `of_500 = 1`, `rest = 300`, `of_100 = 3`.

```c
#include <stdio.h>

int main(void) {
    int amount = 3800;
    int rest = amount;

    int of_1000 = rest / 1000;
    rest = rest - of_1000 * 1000;

    int of_500 = rest / 500;
    rest = rest - of_500 * 500;

    int of_100 = rest / 100;

    printf("1000: %d, 500: %d, 100: %d\n", of_1000, of_500, of_100);
    return 0;
}
```

Output: `1000: 3, 500: 1, 100: 3`.

</details>

### Exercise 5: choose the test cases

An algorithm reports the price of a ticket: free for children under 6, $2000 from 6 to 12 inclusive, and $4000 for everyone else. Which ages would you test it with, and what should each one give?

<details><summary>Show solution</summary>

There are three paths and two edges, and each edge is tested on both sides:

| Age | Expected price | What it tests |
| --- | --- | --- |
| 0 | 0 | the lower extreme |
| 5 | 0 | the last free value |
| 6 | 2000 | the first value with a reduced price |
| 12 | 2000 | the last value with a reduced price |
| 13 | 4000 | the first value with the full price |
| 40 | 4000 | an ordinary case |

</details>
