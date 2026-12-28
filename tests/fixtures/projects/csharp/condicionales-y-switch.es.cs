// check-stdin: "70\n3\n"
Console.Write("Edad: ");
bool edadOk = int.TryParse(Console.ReadLine(), out int edad);
Console.Write("Sala (1 a 3): ");
bool salaOk = int.TryParse(Console.ReadLine(), out int sala);

if (!edadOk || !salaOk || edad < 0)
{
    Console.WriteLine("Datos inválidos");
}
else
{
    int precio = edad switch
    {
        < 12 => 3000,
        >= 65 => 3500,
        _ => 6000
    };

    string pelicula;
    switch (sala)
    {
        case 1:
            pelicula = "El viaje del faro";
            break;
        case 2:
            pelicula = "Noche de cometas";
            break;
        case 3:
            pelicula = "La isla quieta";
            precio += 500;
            break;
        default:
            pelicula = "Sala inexistente";
            precio = 0;
            break;
    }

    string tarifa = edad < 12 || edad >= 65 ? "reducida" : "general";

    Console.WriteLine($"Película: {pelicula}");
    Console.WriteLine($"Tarifa: {tarifa}");
    Console.WriteLine($"Total: $ {precio}");
}
