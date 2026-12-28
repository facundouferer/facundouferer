var fragile = new Fragile("C3", 2);
Shipment[] shipments = [new Envelope("A1"), new Box("B2", 4), fragile];
IInsurable[] insured = [fragile];
int total = 0;

foreach (Shipment shipment in shipments)
{
    Console.WriteLine(shipment.Summary());
    total += shipment.Cost();
}

foreach (IInsurable insurable in insured)
{
    Console.WriteLine($"Insurance: $ {insurable.Insurance()}");
    total += insurable.Insurance();
}

Console.WriteLine($"Total to charge: $ {total}");

interface IInsurable
{
    int Insurance();
}

abstract class Shipment
{
    public Shipment(string code) => Code = code;

    public string Code { get; }

    public abstract int Cost();

    public virtual string Summary() => $"{Code} ({GetType().Name}): $ {Cost()}";
}

class Envelope : Shipment
{
    public Envelope(string code) : base(code)
    {
    }

    public override int Cost() => 900;
}

class Box : Shipment
{
    public Box(string code, int kilos) : base(code) => Kilos = kilos;

    protected int Kilos { get; }

    public override int Cost() => 1500 + Kilos * 300;
}

class Fragile : Box, IInsurable
{
    public Fragile(string code, int kilos) : base(code, kilos)
    {
    }

    public override int Cost() => base.Cost() + 700;

    public override string Summary() => $"{base.Summary()} - handle with care";

    public int Insurance() => Kilos * 250;
}
