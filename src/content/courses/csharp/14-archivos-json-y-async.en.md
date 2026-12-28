---
title: 'Files, JSON and async'
course: 'csharp'
slug: 'archivos-json-y-async'
description: 'Save data to files, convert it to JSON with System.Text.Json and write asynchronous code with Task, async and await.'
order: 14
lang: 'en'
published: true
---

In [the previous lesson](/en/courses/csharp/records-y-pattern-matching) you modelled data with records. Everything you have created so far disappears when the program closes. In this final lesson you make it **persistent** with files and JSON, and learn to **wait without blocking** with `async` and `await`.

## Objectives

- Write and read text files.
- Serialize objects to JSON and get them back.
- Explain what a `Task` is.
- Use `async` and `await` and run tasks concurrently.

## Text files

The `File` class covers the common operations. Relative paths start at the current folder:

```csharp
string folder = "data";
Directory.CreateDirectory(folder);
string path = Path.Combine(folder, "notes.txt");

File.WriteAllText(path, "first line\n");
File.AppendAllText(path, "second line\n");

Console.WriteLine(File.Exists(path));
foreach (string line in File.ReadAllLines(path))
{
    Console.WriteLine(line);
}
```

Output:

```text
True
first line
second line
```

`WriteAllText` replaces the contents; `AppendAllText` adds to the end. `Path.Combine` uses the right separator of each system. For large files, write and read piece by piece with `using`, which closes the file even if there is an error:

```csharp
using (var writer = new StreamWriter("log.txt"))
{
    writer.WriteLine("start");
    writer.WriteLine("end");
}

using var reader = new StreamReader("log.txt");
while (reader.ReadLine() is string line)
{
    Console.WriteLine(line);
}
```

Output:

```text
start
end
```

The disk can fail: catch `FileNotFoundException` or, more generally, `IOException` when you can do something useful with the error.

## JSON

**JSON** is a widely used text format to exchange data. `JsonSerializer` turns objects into text and back:

```csharp
#:property PublishAot=false
using System.Text.Json;

var books = new List<Book> { new("Ficciones", 1944), new("Hopscotch", 1963) };
var options = new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase };

string json = JsonSerializer.Serialize(books, options);
Console.WriteLine(json);

File.WriteAllText("books.json", json);
var loaded = JsonSerializer.Deserialize<List<Book>>(File.ReadAllText("books.json"), options) ?? [];
Console.WriteLine(loaded[1].Year);
Console.WriteLine(loaded[0] == books[0]);

record Book(string Title, int Year);
```

Output:

```text
[{"title":"Ficciones","year":1944},{"title":"Hopscotch","year":1963}]
1963
True
```

The first line, `#:property PublishAot=false`, only matters in **single-file programs**: they publish as Native AOT by default, which disables the reflection-based serialization this example uses. In a normal project (`.csproj`) you do not need it. `Deserialize` returns `null` if the text is `null`; if the JSON is invalid it throws `JsonException`.

## `Task`, `async` and `await`

Waiting for a file, a network or a clock should not stop everything. A **`Task`** represents work that will finish later; `Task<T>` also produces a value. `await` waits for the result **without blocking** the thread, and a method that uses it is marked `async`. Top-level statements already allow `await`.

`Task.Delay` simulates a slow operation without using the network:

```csharp
Console.WriteLine("Requesting data...");
int total = await CountAsync("accounts", 200);
Console.WriteLine($"Total: {total}");

static async Task<int> CountAsync(string name, int delay)
{
    await Task.Delay(delay);
    return name.Length;
}
```

Output:

```text
Requesting data...
Total: 8
```

If the operations are independent, start them and then wait for all of them. That way the total time gets close to that of the slowest one:

```csharp
Task<string> a = DownloadAsync("A", 300);
Task<string> b = DownloadAsync("B", 100);

string[] results = await Task.WhenAll(a, b);
Console.WriteLine(string.Join(", ", results));

await File.WriteAllTextAsync("output.txt", "done");
Console.WriteLine(await File.ReadAllTextAsync("output.txt"));

static async Task<string> DownloadAsync(string id, int delay)
{
    await Task.Delay(delay);
    Console.WriteLine($"Finished {id}");
    return $"result {id}";
}
```

Output:

```text
Finished B
Finished A
result A, result B
done
```

`B` finishes first, but `WhenAll` returns the results in the order in which you passed the tasks. The exceptions of a task surface when you `await` it, so `try`/`catch` works the same.

## Putting it together: reading with a fallback

A real program cannot assume that the file exists or that its contents are valid. This method combines asynchronous reading, JSON and exceptions:

```csharp
#:property PublishAot=false
using System.Text.Json;

Console.WriteLine(await LoadAsync("missing.json"));
await File.WriteAllTextAsync("broken.json", "{ this is not JSON");
Console.WriteLine(await LoadAsync("broken.json"));

static async Task<string> LoadAsync(string path)
{
    try
    {
        string text = await File.ReadAllTextAsync(path);
        var settings = JsonSerializer.Deserialize<Settings>(text);
        return settings?.Theme ?? "light";
    }
    catch (FileNotFoundException)
    {
        return "No file: using the light theme";
    }
    catch (JsonException)
    {
        return "Damaged file: using the light theme";
    }
}

record Settings(string Theme);
```

Output:

```text
No file: using the light theme
Damaged file: using the light theme
```

Only the two failures we know how to handle are caught. A permissions problem, for instance, would keep travelling up and be clearly visible. Note also that the method returns `Task<string>`: its caller can await it, combine it with other tasks or wrap it in its own `try`.

## Common mistakes

- **Using `.Result` or `.Wait()`:** it blocks and can cause deadlocks.
- **Forgetting `await`:** the program carries on without waiting.
- **Using `async void`** outside event handlers: you cannot await it or properly catch its errors.
- **Not closing files:** use `using`.
- **Joining paths by hand** instead of using `Path.Combine`.

## Summary

- `File` and `Path` handle files; `using` releases readers and writers.
- `JsonSerializer` converts between objects and JSON.
- `async`/`await` wait without blocking.
- `Task.WhenAll` combines independent work.

With this you finish the course: you can now read and write programs in modern C#.

## Practice exercises

### Exercise 1: run counter

Store a number in a file, read it (use `0` if it does not exist), add one and print it.

<details><summary>Show solution</summary>

```csharp
string path = "counter.txt";
int times = File.Exists(path) ? int.Parse(File.ReadAllText(path)) : 0;

times++;
File.WriteAllText(path, times.ToString());
Console.WriteLine($"Run {times}");
```

Output:

```text
Run 1
```

</details>

### Exercise 2: settings in JSON

Serialize a record `Settings(string Theme, int Size)` and load it back.

<details><summary>Show solution</summary>

```csharp
#:property PublishAot=false
using System.Text.Json;

string json = JsonSerializer.Serialize(new Settings("dark", 14));
Console.WriteLine(json);

var settings = JsonSerializer.Deserialize<Settings>(json);
Console.WriteLine(settings?.Theme);

record Settings(string Theme, int Size);
```

Output:

```text
{"Theme":"dark","Size":14}
dark
```

</details>

### Exercise 3: add concurrently

Get two amounts with tasks that wait, and print the sum.

<details><summary>Show solution</summary>

```csharp
var tasks = new[] { FetchAsync(20), FetchAsync(22) };
int[] values = await Task.WhenAll(tasks);
Console.WriteLine(values.Sum());

static async Task<int> FetchAsync(int value)
{
    await Task.Delay(50);
    return value;
}
```

Output:

```text
42
```

</details>
