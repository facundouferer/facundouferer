int totalMinutos = 0;

Registrar("Trote", 35, ref totalMinutos);
Registrar("Bicicleta", 80, ref totalMinutos);
Registrar("Natación", 45, ref totalMinutos, intensidad: 3);

Separar(totalMinutos, out int horas, out int minutos);
Console.WriteLine($"Tiempo total: {horas} h {minutos} min");

static int Puntos(int minutos, int intensidad = 1) => minutos * intensidad;

static void Registrar(string actividad, int minutos, ref int acumulado, int intensidad = 1)
{
    acumulado += minutos;
    Console.WriteLine($"{actividad}: {minutos} min, {Puntos(minutos, intensidad)} puntos");
}

static void Separar(int total, out int horas, out int minutos)
{
    horas = total / 60;
    minutos = total % 60;
}
