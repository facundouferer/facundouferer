// check-stdin: "70\n3\n"
Console.Write("Age: ");
bool ageOk = int.TryParse(Console.ReadLine(), out int age);
Console.Write("Screen (1 to 3): ");
bool screenOk = int.TryParse(Console.ReadLine(), out int screen);

if (!ageOk || !screenOk || age < 0)
{
    Console.WriteLine("Invalid data");
}
else
{
    int price = age switch
    {
        < 12 => 3000,
        >= 65 => 3500,
        _ => 6000
    };

    string movie;
    switch (screen)
    {
        case 1:
            movie = "The lighthouse trip";
            break;
        case 2:
            movie = "Night of comets";
            break;
        case 3:
            movie = "The quiet island";
            price += 500;
            break;
        default:
            movie = "No such screen";
            price = 0;
            break;
    }

    string fare = age < 12 || age >= 65 ? "reduced" : "regular";

    Console.WriteLine($"Movie: {movie}");
    Console.WriteLine($"Fare: {fare}");
    Console.WriteLine($"Total: $ {price}");
}
