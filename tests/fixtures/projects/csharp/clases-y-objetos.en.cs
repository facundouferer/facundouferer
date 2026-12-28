var city = new Bike("B-01");
var trail = new Bike("B-02");

Console.WriteLine(city.Rent("Martha"));
Console.WriteLine(city.Rent("Diego"));
Console.WriteLine(trail.Rent("Diego"));
city.GiveBack(12);
Console.WriteLine(city.Rent("Sophie"));

Console.WriteLine(city.Status());
Console.WriteLine(trail.Status());
Console.WriteLine($"Total rentals: {Bike.TotalRentals}");

class Bike
{
    private string customer = "";

    public Bike(string code) => Code = code;

    public static int TotalRentals { get; private set; }
    public string Code { get; }
    public int Kilometers { get; private set; }

    public bool Rent(string name)
    {
        if (customer != "")
        {
            return false;
        }
        customer = name;
        TotalRentals++;
        return true;
    }

    public void GiveBack(int distance)
    {
        if (distance > 0)
        {
            Kilometers += distance;
        }
        customer = "";
    }

    public string Status()
    {
        string situation = customer == "" ? "free" : $"rented by {customer}";
        return $"{Code}: {situation}, {Kilometers} km";
    }
}
