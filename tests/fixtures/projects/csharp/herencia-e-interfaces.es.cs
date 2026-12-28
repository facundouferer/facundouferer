var fragil = new Fragil("C3", 2);
Envio[] envios = [new Sobre("A1"), new Caja("B2", 4), fragil];
IAsegurable[] asegurados = [fragil];
int total = 0;

foreach (Envio envio in envios)
{
    Console.WriteLine(envio.Resumen());
    total += envio.Costo();
}

foreach (IAsegurable asegurable in asegurados)
{
    Console.WriteLine($"Seguro: $ {asegurable.Seguro()}");
    total += asegurable.Seguro();
}

Console.WriteLine($"Total a cobrar: $ {total}");

interface IAsegurable
{
    int Seguro();
}

abstract class Envio
{
    public Envio(string codigo) => Codigo = codigo;

    public string Codigo { get; }

    public abstract int Costo();

    public virtual string Resumen() => $"{Codigo} ({GetType().Name}): $ {Costo()}";
}

class Sobre : Envio
{
    public Sobre(string codigo) : base(codigo)
    {
    }

    public override int Costo() => 900;
}

class Caja : Envio
{
    public Caja(string codigo, int kilos) : base(codigo) => Kilos = kilos;

    protected int Kilos { get; }

    public override int Costo() => 1500 + Kilos * 300;
}

class Fragil : Caja, IAsegurable
{
    public Fragil(string codigo, int kilos) : base(codigo, kilos)
    {
    }

    public override int Costo() => base.Costo() + 700;

    public override string Resumen() => $"{base.Resumen()} - con cuidado";

    public int Seguro() => Kilos * 250;
}
