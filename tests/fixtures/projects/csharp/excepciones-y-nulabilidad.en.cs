string[] orders = ["3", "two", "0", "9", "2"];
var machine = new Machine(6);

foreach (string order in orders)
{
    try
    {
        int quantity = int.Parse(order);
        machine.Sell(quantity);
        Console.WriteLine($"Order {order}: delivered");
    }
    catch (FormatException)
    {
        Console.WriteLine($"Order {order}: not a number");
    }
    catch (ArgumentOutOfRangeException)
    {
        Console.WriteLine($"Order {order}: invalid quantity");
    }
    catch (OutOfStockException e)
    {
        Console.WriteLine($"Order {order}: {e.Message}");
    }
}

Console.WriteLine($"Cans left: {machine.Stock}");
Console.WriteLine($"Last error: {machine.LastError ?? "none"}");

class OutOfStockException : Exception
{
    public OutOfStockException(string message) : base(message)
    {
    }
}

class Machine
{
    public Machine(int stock) => Stock = stock;

    public int Stock { get; private set; }
    public string? LastError { get; private set; }

    public void Sell(int quantity)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(quantity);

        if (quantity > Stock)
        {
            LastError = $"only {Stock} left";
            throw new OutOfStockException(LastError);
        }
        Stock -= quantity;
    }
}
