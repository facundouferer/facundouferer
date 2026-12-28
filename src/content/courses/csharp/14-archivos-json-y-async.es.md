---
title: 'Archivos, JSON y async'
course: 'csharp'
slug: 'archivos-json-y-async'
description: 'Guarda datos en archivos, conviértelos a JSON con System.Text.Json y escribe código asíncrono con Task, async y await.'
order: 14
lang: 'es'
published: true
---

En [la lección anterior](/cursos/csharp/records-y-pattern-matching) modelaste datos con records. Todo lo que creaste hasta ahora desaparece al cerrar el programa. En esta lección final lo haces **persistente** con archivos y JSON, y aprendes a **esperar sin bloquear** con `async` y `await`.

## Objetivos

- Escribir y leer archivos de texto.
- Serializar objetos a JSON y recuperarlos.
- Explicar qué es una `Task`.
- Usar `async` y `await` y ejecutar tareas de forma concurrente.

## Archivos de texto

La clase `File` cubre las operaciones comunes. Las rutas relativas parten de la carpeta actual:

```csharp
string carpeta = "datos";
Directory.CreateDirectory(carpeta);
string ruta = Path.Combine(carpeta, "notas.txt");

File.WriteAllText(ruta, "primera línea\n");
File.AppendAllText(ruta, "segunda línea\n");

Console.WriteLine(File.Exists(ruta));
foreach (string linea in File.ReadAllLines(ruta))
{
    Console.WriteLine(linea);
}
```

Salida:

```text
True
primera línea
segunda línea
```

`WriteAllText` reemplaza el contenido; `AppendAllText` agrega al final. `Path.Combine` usa el separador correcto de cada sistema. Para archivos grandes, escribe y lee por partes con `using`, que cierra el archivo aunque haya un error:

```csharp
using (var escritor = new StreamWriter("registro.txt"))
{
    escritor.WriteLine("inicio");
    escritor.WriteLine("fin");
}

using var lector = new StreamReader("registro.txt");
while (lector.ReadLine() is string linea)
{
    Console.WriteLine(linea);
}
```

Salida:

```text
inicio
fin
```

El disco puede fallar: captura `FileNotFoundException` o, más en general, `IOException` cuando puedas hacer algo útil con el error.

## JSON

**JSON** es un formato de texto muy usado para intercambiar datos. `JsonSerializer` convierte objetos en texto y viceversa:

```csharp
#:property PublishAot=false
using System.Text.Json;

var libros = new List<Libro> { new("Ficciones", 1944), new("Rayuela", 1963) };
var opciones = new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase };

string json = JsonSerializer.Serialize(libros, opciones);
Console.WriteLine(json);

File.WriteAllText("libros.json", json);
var leidos = JsonSerializer.Deserialize<List<Libro>>(File.ReadAllText("libros.json"), opciones) ?? [];
Console.WriteLine(leidos[1].Anio);
Console.WriteLine(leidos[0] == libros[0]);

record Libro(string Titulo, int Anio);
```

Salida:

```text
[{"titulo":"Ficciones","anio":1944},{"titulo":"Rayuela","anio":1963}]
1963
True
```

La primera línea, `#:property PublishAot=false`, solo importa en **programas de un archivo**: estos se publican por defecto como Native AOT, que desactiva la serialización por reflexión que usa este ejemplo. En un proyecto normal (`.csproj`) no la necesitas. `Deserialize` devuelve `null` si el texto es `null`; si el JSON es inválido lanza `JsonException`.

## `Task`, `async` y `await`

Esperar un archivo, una red o un reloj no debería detener todo. Una **`Task`** representa un trabajo que terminará después; `Task<T>` además produce un valor. `await` espera el resultado **sin bloquear** el hilo, y un método que lo usa se marca `async`. Las instrucciones de nivel superior ya permiten `await`.

`Task.Delay` simula una operación lenta sin usar la red:

```csharp
Console.WriteLine("Pidiendo datos...");
int total = await ContarAsync("usuarios", 200);
Console.WriteLine($"Total: {total}");

static async Task<int> ContarAsync(string nombre, int demora)
{
    await Task.Delay(demora);
    return nombre.Length;
}
```

Salida:

```text
Pidiendo datos...
Total: 8
```

Si las operaciones son independientes, inícialas y luego espera todas. Así el tiempo total se acerca al de la más lenta:

```csharp
Task<string> a = DescargarAsync("A", 300);
Task<string> b = DescargarAsync("B", 100);

string[] resultados = await Task.WhenAll(a, b);
Console.WriteLine(string.Join(", ", resultados));

await File.WriteAllTextAsync("salida.txt", "listo");
Console.WriteLine(await File.ReadAllTextAsync("salida.txt"));

static async Task<string> DescargarAsync(string id, int demora)
{
    await Task.Delay(demora);
    Console.WriteLine($"Terminó {id}");
    return $"resultado {id}";
}
```

Salida:

```text
Terminó B
Terminó A
resultado A, resultado B
listo
```

`B` termina primero, pero `WhenAll` devuelve los resultados en el orden en que pasaste las tareas. Las excepciones de una tarea aparecen al hacer `await`, así que `try`/`catch` funciona igual.

## Todo junto: leer con respaldo

Un programa real no puede suponer que el archivo existe ni que su contenido es válido. Este método combina lectura asíncrona, JSON y excepciones:

```csharp
#:property PublishAot=false
using System.Text.Json;

Console.WriteLine(await CargarAsync("falta.json"));
await File.WriteAllTextAsync("roto.json", "{ esto no es JSON");
Console.WriteLine(await CargarAsync("roto.json"));

static async Task<string> CargarAsync(string ruta)
{
    try
    {
        string texto = await File.ReadAllTextAsync(ruta);
        var ajustes = JsonSerializer.Deserialize<Ajustes>(texto);
        return ajustes?.Tema ?? "claro";
    }
    catch (FileNotFoundException)
    {
        return "Sin archivo: uso el tema claro";
    }
    catch (JsonException)
    {
        return "Archivo dañado: uso el tema claro";
    }
}

record Ajustes(string Tema);
```

Salida:

```text
Sin archivo: uso el tema claro
Archivo dañado: uso el tema claro
```

Solo se capturan los dos fallos que sabemos resolver. Un problema de permisos, por ejemplo, seguiría subiendo y se vería con claridad. Observa también que el método devuelve `Task<string>`: quien lo llama puede esperarlo, combinarlo con otras tareas o rodearlo con su propio `try`.

## Errores comunes

- **Usar `.Result` o `.Wait()`:** bloquea y puede provocar interbloqueos.
- **Olvidar `await`:** el programa sigue sin esperar.
- **Usar `async void`** fuera de manejadores de eventos: no se puede esperar ni capturar bien sus errores.
- **No cerrar archivos:** usa `using`.
- **Concatenar rutas a mano** en lugar de usar `Path.Combine`.

## Resumen

- `File` y `Path` manejan archivos; `using` libera lectores y escritores.
- `JsonSerializer` convierte entre objetos y JSON.
- `async`/`await` esperan sin bloquear.
- `Task.WhenAll` combina trabajos independientes.

Con esto terminas el curso: ya puedes leer y escribir programas en C# moderno.

## Ejercicios prácticos

### Ejercicio 1: contador de ejecuciones

Guarda un número en un archivo, léelo (usa `0` si no existe), súmale uno y muéstralo.

<details><summary>Ver solución</summary>

```csharp
string ruta = "contador.txt";
int veces = File.Exists(ruta) ? int.Parse(File.ReadAllText(ruta)) : 0;

veces++;
File.WriteAllText(ruta, veces.ToString());
Console.WriteLine($"Ejecución {veces}");
```

Salida:

```text
Ejecución 1
```

</details>

### Ejercicio 2: configuración en JSON

Serializa un record `Config(string Tema, int Tamanio)` y recupéralo.

<details><summary>Ver solución</summary>

```csharp
#:property PublishAot=false
using System.Text.Json;

string json = JsonSerializer.Serialize(new Config("oscuro", 14));
Console.WriteLine(json);

var config = JsonSerializer.Deserialize<Config>(json);
Console.WriteLine(config?.Tema);

record Config(string Tema, int Tamanio);
```

Salida:

```text
{"Tema":"oscuro","Tamanio":14}
oscuro
```

</details>

### Ejercicio 3: sumar de forma concurrente

Calcula dos cantidades con tareas que esperan y muestra la suma.

<details><summary>Ver solución</summary>

```csharp
var tareas = new[] { ObtenerAsync(20), ObtenerAsync(22) };
int[] valores = await Task.WhenAll(tareas);
Console.WriteLine(valores.Sum());

static async Task<int> ObtenerAsync(int valor)
{
    await Task.Delay(50);
    return valor;
}
```

Salida:

```text
42
```

</details>
