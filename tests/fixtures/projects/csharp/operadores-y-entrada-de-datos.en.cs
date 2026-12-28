// check-stdin: "137\n12\n"
Console.Write("Cookies baked: ");
int total = int.Parse(Console.ReadLine() ?? "0");
Console.Write("Cookies per box: ");
int perBox = int.Parse(Console.ReadLine() ?? "1");

int boxes = total / perBox;
int loose = total % perBox;
int missing = perBox - loose;

Console.WriteLine($"Full boxes: {boxes}");
Console.WriteLine($"Loose cookies: {loose}");
Console.WriteLine($"Needed for another box: {missing}");
Console.WriteLine($"Enough for 10 boxes?: {boxes >= 10}");
