var sales = new List<Sale>
{
    new("Tea", "grocery", 3, 2500),
    new("Notebook", "stationery", 5, 1200),
    new("Rice", "grocery", 2, 1100),
    new("Pencil", "stationery", 12, 300),
    new("Oil", "grocery", 1, 4200)
};

Func<Sale, int> amount = s => s.Units * s.Price;
int minimum = 4000;

var featured = sales
    .Where(s => amount(s) >= minimum)
    .OrderByDescending(amount)
    .Select(s => $"{s.Product} ($ {amount(s)})");

Console.WriteLine($"Featured: {string.Join(", ", featured)}");
Console.WriteLine($"Total: $ {sales.Sum(amount)}");
Console.WriteLine($"Best seller: {sales.MaxBy(s => s.Units)?.Product}");

foreach (var group in sales.GroupBy(s => s.Category).OrderBy(g => g.Key))
{
    Console.WriteLine($"{group.Key}: {group.Count()} sales, $ {group.Sum(amount)}");
}

class Sale
{
    public Sale(string product, string category, int units, int price)
    {
        Product = product;
        Category = category;
        Units = units;
        Price = price;
    }

    public string Product { get; }
    public string Category { get; }
    public int Units { get; }
    public int Price { get; }
}
