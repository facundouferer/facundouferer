const string Libreria = "El Faro";
int pedido = 42;
string titulo = "Atlas de aves";
char seccion = 'N';
int paginas = 264;
int precio = 18500;
bool envio = false;
double horasDeLectura = 9.8;
int horasCompletas = (int)horasDeLectura;

Console.WriteLine($"Librería {Libreria}");
Console.WriteLine($"Pedido: {pedido:D5}");
Console.WriteLine($"Título: {titulo}");
Console.WriteLine($"Sección: {seccion}");
Console.WriteLine($"Páginas: {paginas}");
Console.WriteLine($"Precio: $ {precio}");
Console.WriteLine($"Envío a domicilio: {envio}");
Console.WriteLine($"Horas completas de lectura: {horasCompletas}");
