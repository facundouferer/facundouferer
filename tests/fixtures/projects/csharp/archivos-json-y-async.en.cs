using System.Text.Json;

string path = Path.Combine("data", "tasks.json");
Directory.CreateDirectory("data");

var tasks = new List<Chore>
{
    new("Water the plants", 10, false),
    new("Pay the power bill", 5, true),
    new("Call the garage", 15, false)
};

await File.WriteAllTextAsync(path, JsonSerializer.Serialize(tasks));

string text = await File.ReadAllTextAsync(path);
var loaded = JsonSerializer.Deserialize<List<Chore>>(text) ?? [];

Console.WriteLine($"Saved tasks: {loaded.Count}");
var pending = loaded.Where(t => !t.Done).ToList();
Console.WriteLine($"Pending: {pending.Count} ({pending.Sum(t => t.Minutes)} min)");

string[] notices = await Task.WhenAll(pending.Select(NotifyAsync));
foreach (string notice in notices)
{
    Console.WriteLine(notice);
}
Console.WriteLine(JsonSerializer.Serialize(loaded[0]));

static async Task<string> NotifyAsync(Chore chore)
{
    await Task.Delay(chore.Minutes * 10);
    return $"Reminder: {chore.Title}";
}

record Chore(string Title, int Minutes, bool Done);
