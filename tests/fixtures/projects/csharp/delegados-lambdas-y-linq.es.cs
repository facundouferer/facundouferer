var ventas = new List<Venta>
{
    new("Yerba", "almacén", 3, 2500),
    new("Cuaderno", "librería", 5, 1200),
    new("Arroz", "almacén", 2, 1100),
    new("Lápiz", "librería", 12, 300),
    new("Aceite", "almacén", 1, 4200)
};

Func<Venta, int> importe = v => v.Unidades * v.Precio;
int minimo = 4000;

var destacadas = ventas
    .Where(v => importe(v) >= minimo)
    .OrderByDescending(importe)
    .Select(v => $"{v.Producto} ($ {importe(v)})");

Console.WriteLine($"Destacadas: {string.Join(", ", destacadas)}");
Console.WriteLine($"Total: $ {ventas.Sum(importe)}");
Console.WriteLine($"Más vendido: {ventas.MaxBy(v => v.Unidades)?.Producto}");

foreach (var grupo in ventas.GroupBy(v => v.Rubro).OrderBy(g => g.Key))
{
    Console.WriteLine($"{grupo.Key}: {grupo.Count()} ventas, $ {grupo.Sum(importe)}");
}

class Venta
{
    public Venta(string producto, string rubro, int unidades, int precio)
    {
        Producto = producto;
        Rubro = rubro;
        Unidades = unidades;
        Precio = precio;
    }

    public string Producto { get; }
    public string Rubro { get; }
    public int Unidades { get; }
    public int Precio { get; }
}
