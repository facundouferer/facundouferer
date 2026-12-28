var tienda = new Bicicleta("B-01");
var paseo = new Bicicleta("B-02");

Console.WriteLine(tienda.Alquilar("Marta"));
Console.WriteLine(tienda.Alquilar("Diego"));
Console.WriteLine(paseo.Alquilar("Diego"));
tienda.Devolver(12);
Console.WriteLine(tienda.Alquilar("Sofía"));

Console.WriteLine(tienda.Estado());
Console.WriteLine(paseo.Estado());
Console.WriteLine($"Alquileres totales: {Bicicleta.TotalAlquileres}");

class Bicicleta
{
    private string cliente = "";

    public Bicicleta(string codigo) => Codigo = codigo;

    public static int TotalAlquileres { get; private set; }
    public string Codigo { get; }
    public int Kilometros { get; private set; }

    public bool Alquilar(string nombre)
    {
        if (cliente != "")
        {
            return false;
        }
        cliente = nombre;
        TotalAlquileres++;
        return true;
    }

    public void Devolver(int recorrido)
    {
        if (recorrido > 0)
        {
            Kilometros += recorrido;
        }
        cliente = "";
    }

    public string Estado()
    {
        string situacion = cliente == "" ? "libre" : $"alquilada por {cliente}";
        return $"{Codigo}: {situacion}, {Kilometros} km";
    }
}
