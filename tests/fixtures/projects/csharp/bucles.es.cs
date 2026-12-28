// check-stdin: "500\nhola\n1200\n-3\n300\n0\n"
int total = 0;
int cantidad = 0;
int mayor = 0;

while (true)
{
    Console.Write("Depósito (0 para terminar): ");
    if (!int.TryParse(Console.ReadLine(), out int monto) || monto < 0)
    {
        Console.WriteLine("Monto inválido");
        continue;
    }
    if (monto == 0)
    {
        break;
    }
    total += monto;
    cantidad++;
    if (monto > mayor)
    {
        mayor = monto;
    }
}

Console.WriteLine($"Depósitos: {cantidad}");
Console.WriteLine($"Total ahorrado: {total}");
Console.WriteLine($"Depósito mayor: {mayor}");
Console.Write("Progreso: ");
for (int i = 0; i < total / 100; i++)
{
    Console.Write('#');
}
Console.WriteLine();
