// check-stdin: "500\nhello\n1200\n-3\n300\n0\n"
int total = 0;
int count = 0;
int largest = 0;

while (true)
{
    Console.Write("Deposit (0 to finish): ");
    if (!int.TryParse(Console.ReadLine(), out int amount) || amount < 0)
    {
        Console.WriteLine("Invalid amount");
        continue;
    }
    if (amount == 0)
    {
        break;
    }
    total += amount;
    count++;
    if (amount > largest)
    {
        largest = amount;
    }
}

Console.WriteLine($"Deposits: {count}");
Console.WriteLine($"Total saved: {total}");
Console.WriteLine($"Largest deposit: {largest}");
Console.Write("Progress: ");
for (int i = 0; i < total / 100; i++)
{
    Console.Write('#');
}
Console.WriteLine();
