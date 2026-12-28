int totalMinutes = 0;

Log("Jogging", 35, ref totalMinutes);
Log("Cycling", 80, ref totalMinutes);
Log("Swimming", 45, ref totalMinutes, intensity: 3);

Split(totalMinutes, out int hours, out int minutes);
Console.WriteLine($"Total time: {hours} h {minutes} min");

static int Points(int minutes, int intensity = 1) => minutes * intensity;

static void Log(string activity, int minutes, ref int accumulated, int intensity = 1)
{
    accumulated += minutes;
    Console.WriteLine($"{activity}: {minutes} min, {Points(minutes, intensity)} points");
}

static void Split(int total, out int hours, out int minutes)
{
    hours = total / 60;
    minutes = total % 60;
}
