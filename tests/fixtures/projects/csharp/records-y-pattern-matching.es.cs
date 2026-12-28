var inicio = new Robot(0, 0);
string[][] ordenes =
[
    ["avanzar", "3", "2"],
    ["avanzar", "-1", "4"],
    ["saltar"],
    ["volver"],
    ["avanzar", "5", "0"]
];

var robot = inicio;

foreach (string[] orden in ordenes)
{
    robot = orden switch
    {
        ["avanzar", var x, var y] => robot with { X = robot.X + int.Parse(x), Y = robot.Y + int.Parse(y) },
        ["volver"] => inicio,
        _ => robot
    };

    Console.WriteLine($"{string.Join(" ", orden)} -> {robot} [{Zona(robot)}]");
}

Console.WriteLine($"¿Está en el inicio?: {robot == inicio}");

static string Zona(Robot r) => r switch
{
    { X: 0, Y: 0 } => "base",
    { X: > 0, Y: > 0 } => "noreste",
    Robot(var x, var y) when x == 0 || y == 0 => "sobre un eje",
    _ => "otra zona"
};

record Robot(int X, int Y);
