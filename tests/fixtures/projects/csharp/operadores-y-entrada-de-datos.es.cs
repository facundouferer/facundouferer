// check-stdin: "137\n12\n"
Console.Write("Alfajores horneados: ");
int total = int.Parse(Console.ReadLine() ?? "0");
Console.Write("Alfajores por caja: ");
int porCaja = int.Parse(Console.ReadLine() ?? "1");

int cajas = total / porCaja;
int sueltos = total % porCaja;
int faltan = porCaja - sueltos;

Console.WriteLine($"Cajas completas: {cajas}");
Console.WriteLine($"Alfajores sueltos: {sueltos}");
Console.WriteLine($"Faltan para otra caja: {faltan}");
Console.WriteLine($"¿Alcanza para 10 cajas?: {cajas >= 10}");
