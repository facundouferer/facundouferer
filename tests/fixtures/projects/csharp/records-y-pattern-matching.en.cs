var start = new Robot(0, 0);
string[][] commands =
[
    ["move", "3", "2"],
    ["move", "-1", "4"],
    ["jump"],
    ["return"],
    ["move", "5", "0"]
];

var robot = start;

foreach (string[] command in commands)
{
    robot = command switch
    {
        ["move", var x, var y] => robot with { X = robot.X + int.Parse(x), Y = robot.Y + int.Parse(y) },
        ["return"] => start,
        _ => robot
    };

    Console.WriteLine($"{string.Join(" ", command)} -> {robot} [{Zone(robot)}]");
}

Console.WriteLine($"Back at the start?: {robot == start}");

static string Zone(Robot r) => r switch
{
    { X: 0, Y: 0 } => "base",
    { X: > 0, Y: > 0 } => "northeast",
    Robot(var x, var y) when x == 0 || y == 0 => "on an axis",
    _ => "another zone"
};

record Robot(int X, int Y);
