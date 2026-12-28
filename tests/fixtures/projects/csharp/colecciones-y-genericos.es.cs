var turnos = new Queue<string>(["Ana:corte", "Bruno:color", "Carla:corte", "Ana:peinado", "Dario:corte"]);
var precios = new Dictionary<string, int>
{
    ["corte"] = 8000,
    ["color"] = 15000
};
var clientes = new HashSet<string>();
var atendidos = new Stack<string>();
var pendientes = new List<string>();
int caja = 0;

while (turnos.Count > 0)
{
    string[] partes = turnos.Dequeue().Split(':');
    string nombre = partes[0];
    string servicio = partes[1];

    if (precios.TryGetValue(servicio, out int precio))
    {
        caja += precio;
        clientes.Add(nombre);
        atendidos.Push(nombre);
        Console.WriteLine($"{nombre}: {servicio} $ {precio}");
    }
    else
    {
        pendientes.Add($"{nombre} ({servicio})");
    }
}

Console.WriteLine($"Caja del día: $ {caja}");
Console.WriteLine($"Clientes distintos: {clientes.Count}");
Console.WriteLine($"Último atendido: {Ultimo(atendidos)}");
Console.WriteLine($"Sin precio: {string.Join(", ", pendientes)}");

static T Ultimo<T>(Stack<T> pila) => pila.Peek();
