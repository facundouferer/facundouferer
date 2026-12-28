---
course: 'csharp'
lesson: 'archivos-json-y-async'
slug: 'autoevaluacion-archivos-json-y-async'
title: 'Autoevaluación: Archivos, JSON y async'
description: 'Doce preguntas sobre File y Path, lectores y escritores, JsonSerializer, Task, async, await y Task.WhenAll.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "dos\ntres"
    prompt: '¿Qué muestra este programa?'
    code: |-
      File.WriteAllText("a.txt", "uno\n");
      File.WriteAllText("a.txt", "dos\n");
      File.AppendAllText("a.txt", "tres\n");

      foreach (string linea in File.ReadAllLines("a.txt"))
      {
          Console.WriteLine(linea);
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`uno`, `dos` y `tres`'
      - id: 'b'
        text: '`dos` y `tres`'
      - id: 'c'
        text: 'Solo `tres`'
      - id: 'd'
        text: '`uno` y `tres`'
    correctOptionId: 'b'
    explanation: >-
      `WriteAllText` reemplaza el contenido y `AppendAllText` agrega al final.
  - kind: 'true-false'
    id: 'q2'
    prompt: '`Path.Combine` arma una ruta usando el separador que corresponde al sistema operativo.'
    correctAnswer: true
    explanation: >-
      Por eso es preferible a unir textos con `/` o `\` a mano.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "False\nTrue"
    prompt: '¿Qué muestra este programa en una carpeta vacía?'
    code: |-
      Console.WriteLine(File.Exists("notas.txt"));
      File.WriteAllText("notas.txt", "x");
      Console.WriteLine(File.Exists("notas.txt"));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`True` y `True`'
      - id: 'b'
        text: '`False` y `False`'
      - id: 'c'
        text: '`False` y `True`'
      - id: 'd'
        text: 'Se detiene con `FileNotFoundException`.'
    correctOptionId: 'c'
    explanation: >-
      `Exists` solo responde si el archivo está; no falla cuando falta.
  - kind: 'single-choice'
    id: 'q4'
    # check: run
    prompt: 'Este bloque escribe en un archivo. ¿Qué aporta `using`?'
    code: |-
      using (var salida = new StreamWriter("log.txt"))
      {
          salida.WriteLine("inicio");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Cierra el archivo al salir del bloque, aun si hubo un error.'
      - id: 'b'
        text: 'Evita que el disco pueda producir excepciones.'
      - id: 'c'
        text: 'Importa el espacio de nombres de los archivos.'
      - id: 'd'
        text: 'Hace que la escritura se ejecute en segundo plano.'
    correctOptionId: 'a'
    explanation: >-
      `using` llama a `Dispose` al terminar el bloque. No impide errores ni hace
      asíncrona la escritura.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "{\"titulo\":\"Fin\",\"paginas\":2}"
    prompt: '¿Qué muestra este programa?'
    code: |-
      using System.Text.Json;

      var opciones = new JsonSerializerOptions
      {
          PropertyNamingPolicy = JsonNamingPolicy.CamelCase
      };

      Console.WriteLine(JsonSerializer.Serialize(new Libro("Fin", 2), opciones));

      record Libro(string Titulo, int Paginas);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`{"Titulo":"Fin","Paginas":2}`'
      - id: 'b'
        text: '`Libro { Titulo = Fin, Paginas = 2 }`'
      - id: 'c'
        text: '`[Fin, 2]`'
      - id: 'd'
        text: '`{"titulo":"Fin","paginas":2}`'
    correctOptionId: 'd'
    explanation: >-
      `CamelCase` pone en minúscula la primera letra de los nombres de las
      propiedades en el JSON.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué hace `JsonSerializer.Deserialize<T>` si el texto no es JSON válido?'
    options:
      - id: 'a'
        text: 'Devuelve `null` sin avisar.'
      - id: 'b'
        text: 'Lanza `JsonException`.'
      - id: 'c'
        text: 'Lanza `FileNotFoundException`.'
      - id: 'd'
        text: 'Crea un objeto `T` con los valores por defecto.'
    correctOptionId: 'b'
    explanation: >-
      El JSON mal formado lanza `JsonException`, que conviene capturar si hay un
      valor alternativo.
  - kind: 'true-false'
    id: 'q7'
    prompt: '`await` bloquea el hilo hasta que la tarea termina, igual que `.Wait()`.'
    correctAnswer: false
    explanation: >-
      `await` espera sin bloquear. `.Wait()` y `.Result` sí bloquean y pueden
      provocar interbloqueos.
  - kind: 'single-choice'
    id: 'q8'
    # check: output "antes\n4"
    prompt: '¿Qué muestra este programa?'
    code: |-
      Console.WriteLine("antes");
      int largo = await MedirAsync("casa");
      Console.WriteLine(largo);

      static async Task<int> MedirAsync(string texto)
      {
          await Task.Delay(10);
          return texto.Length;
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`4` y `antes`'
      - id: 'b'
        text: '`antes` y `Task`'
      - id: 'c'
        text: '`antes` y `4`'
      - id: 'd'
        text: 'Solo `antes`'
    correctOptionId: 'c'
    explanation: >-
      `await` espera la tarea y entrega su resultado, un `int`, antes de seguir.
  - kind: 'single-choice'
    id: 'q9'
    # check: output "B\nA\nA, B"
    prompt: '¿Qué muestra este programa?'
    code: |-
      var a = EsperarAsync("A", 300);
      var b = EsperarAsync("B", 50);
      string[] r = await Task.WhenAll(a, b);
      Console.WriteLine(string.Join(", ", r));

      static async Task<string> EsperarAsync(string id, int ms)
      {
          await Task.Delay(ms);
          Console.WriteLine(id);
          return id;
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`A`, `B` y `A, B`'
      - id: 'b'
        text: '`B`, `A` y `B, A`'
      - id: 'c'
        text: '`A`, `B` y `B, A`'
      - id: 'd'
        text: '`B`, `A` y `A, B`'
    correctOptionId: 'd'
    explanation: >-
      `B` termina antes, pero `WhenAll` devuelve los resultados en el orden en
      que se pasaron las tareas.
  - kind: 'true-false'
    id: 'q10'
    # check: output "capturado"
    prompt: 'La excepción de una tarea se puede capturar con `try`/`catch` alrededor del `await`, así que este programa muestra `capturado`.'
    code: |-
      try
      {
          await FallarAsync();
      }
      catch (InvalidOperationException)
      {
          Console.WriteLine("capturado");
      }

      static async Task FallarAsync()
      {
          await Task.Delay(10);
          throw new InvalidOperationException();
      }
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      La excepción aparece al hacer `await`, por lo que el `catch` la recibe.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Conviene declarar como `async void` cualquier método asíncrono que no devuelva datos.'
    correctAnswer: false
    explanation: >-
      `async void` no se puede esperar ni capturar bien; se usa `Task`, y `void`
      solo en manejadores de eventos.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'En un programa de un solo archivo, ¿para qué sirve `#:property PublishAot=false` al usar `JsonSerializer` como en la lección?'
    options:
      - id: 'a'
        text: 'Para que la serialización por reflexión no quede desactivada.'
      - id: 'b'
        text: 'Para poder usar `await` en las instrucciones del programa.'
      - id: 'c'
        text: 'Para escribir los nombres del JSON en `camelCase`.'
      - id: 'd'
        text: 'Para que el archivo se compile como un proyecto `.csproj`.'
    correctOptionId: 'a'
    explanation: >-
      Los programas de un archivo se publican por defecto como Native AOT, que
      desactiva la serialización por reflexión.
---
