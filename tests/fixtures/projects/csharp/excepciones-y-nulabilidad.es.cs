string[] pedidos = ["3", "dos", "0", "9", "2"];
var maquina = new Maquina(6);

foreach (string pedido in pedidos)
{
    try
    {
        int cantidad = int.Parse(pedido);
        maquina.Vender(cantidad);
        Console.WriteLine($"Pedido {pedido}: entregado");
    }
    catch (FormatException)
    {
        Console.WriteLine($"Pedido {pedido}: no es un número");
    }
    catch (ArgumentOutOfRangeException)
    {
        Console.WriteLine($"Pedido {pedido}: cantidad no válida");
    }
    catch (SinStockException e)
    {
        Console.WriteLine($"Pedido {pedido}: {e.Message}");
    }
}

Console.WriteLine($"Latas restantes: {maquina.Stock}");
Console.WriteLine($"Último error: {maquina.UltimoError ?? "ninguno"}");

class SinStockException : Exception
{
    public SinStockException(string mensaje) : base(mensaje)
    {
    }
}

class Maquina
{
    public Maquina(int stock) => Stock = stock;

    public int Stock { get; private set; }
    public string? UltimoError { get; private set; }

    public void Vender(int cantidad)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(cantidad);

        if (cantidad > Stock)
        {
            UltimoError = $"solo quedan {Stock}";
            throw new SinStockException(UltimoError);
        }
        Stock -= cantidad;
    }
}
