string[] equipos = ["Pumas", "Zorros", "Halcones", "Lobos"];
int[] puntos = [18, 25, 11, 22];

for (int i = 0; i < equipos.Length; i++)
{
    Console.WriteLine($"{equipos[i].ToUpper()}: {puntos[i]}");
}

int[] ordenados = puntos[..];
Array.Sort(ordenados);
Array.Reverse(ordenados);

Console.WriteLine($"Puntajes de mayor a menor: {string.Join(", ", ordenados)}");
Console.WriteLine($"Podio: {string.Join(" | ", ordenados[..3])}");
Console.WriteLine($"Campeón: {equipos[Array.IndexOf(puntos, ordenados[0])]}");
Console.WriteLine($"Último: {equipos[Array.IndexOf(puntos, ordenados[^1])]}");
