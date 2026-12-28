string[] teams = ["Pumas", "Foxes", "Hawks", "Wolves"];
int[] points = [18, 25, 11, 22];

for (int i = 0; i < teams.Length; i++)
{
    Console.WriteLine($"{teams[i].ToUpper()}: {points[i]}");
}

int[] sorted = points[..];
Array.Sort(sorted);
Array.Reverse(sorted);

Console.WriteLine($"Scores from high to low: {string.Join(", ", sorted)}");
Console.WriteLine($"Podium: {string.Join(" | ", sorted[..3])}");
Console.WriteLine($"Champion: {teams[Array.IndexOf(points, sorted[0])]}");
Console.WriteLine($"Last: {teams[Array.IndexOf(points, sorted[^1])]}");
