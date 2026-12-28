using System.Text.Json;

string ruta = Path.Combine("datos", "tareas.json");
Directory.CreateDirectory("datos");

var tareas = new List<Tarea>
{
    new("Regar las plantas", 10, false),
    new("Pagar la luz", 5, true),
    new("Llamar al taller", 15, false)
};

await File.WriteAllTextAsync(ruta, JsonSerializer.Serialize(tareas));

string texto = await File.ReadAllTextAsync(ruta);
var leidas = JsonSerializer.Deserialize<List<Tarea>>(texto) ?? [];

Console.WriteLine($"Tareas guardadas: {leidas.Count}");
var pendientes = leidas.Where(t => !t.Hecha).ToList();
Console.WriteLine($"Pendientes: {pendientes.Count} ({pendientes.Sum(t => t.Minutos)} min)");

string[] avisos = await Task.WhenAll(pendientes.Select(AvisarAsync));
foreach (string aviso in avisos)
{
    Console.WriteLine(aviso);
}
Console.WriteLine(JsonSerializer.Serialize(leidas[0]));

static async Task<string> AvisarAsync(Tarea tarea)
{
    await Task.Delay(tarea.Minutos * 10);
    return $"Recordatorio: {tarea.Titulo}";
}

record Tarea(string Titulo, int Minutos, bool Hecha);
