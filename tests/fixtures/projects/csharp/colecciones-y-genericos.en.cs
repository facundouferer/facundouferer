var appointments = new Queue<string>(["Anna:cut", "Bruno:color", "Carla:cut", "Anna:styling", "Darius:cut"]);
var prices = new Dictionary<string, int>
{
    ["cut"] = 8000,
    ["color"] = 15000
};
var customers = new HashSet<string>();
var served = new Stack<string>();
var pending = new List<string>();
int till = 0;

while (appointments.Count > 0)
{
    string[] parts = appointments.Dequeue().Split(':');
    string name = parts[0];
    string service = parts[1];

    if (prices.TryGetValue(service, out int price))
    {
        till += price;
        customers.Add(name);
        served.Push(name);
        Console.WriteLine($"{name}: {service} $ {price}");
    }
    else
    {
        pending.Add($"{name} ({service})");
    }
}

Console.WriteLine($"Day's takings: $ {till}");
Console.WriteLine($"Different customers: {customers.Count}");
Console.WriteLine($"Last served: {Last(served)}");
Console.WriteLine($"No price: {string.Join(", ", pending)}");

static T Last<T>(Stack<T> stack) => stack.Peek();
