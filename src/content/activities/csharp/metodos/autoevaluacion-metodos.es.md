---
course: 'csharp'
lesson: 'metodos'
slug: 'autoevaluacion-metodos'
title: 'Autoevaluación: Métodos'
description: 'Once preguntas sobre parámetros y retorno, paso por valor, ref y out, parámetros opcionales y con nombre, alcance, sobrecarga y recursión.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 13
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "Listo\nHola, Iván"
    prompt: '¿Qué muestra este programa?'
    code: |-
      Console.WriteLine("Listo");
      Saludar("Iván");

      void Saludar(string nombre)
      {
          Console.WriteLine($"Hola, {nombre}");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Hola, Iván` y `Listo`'
      - id: 'b'
        text: '`Listo` y `Hola, Iván`'
      - id: 'c'
        text: 'Solo `Listo`'
      - id: 'd'
        text: 'No compila: el método se usa antes de declararlo.'
    correctOptionId: 'b'
    explanation: >-
      Las instrucciones se ejecutan en orden. Una función local puede escribirse
      antes o después de donde se llama.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'En `void Saludar(string nombre)`, `void` indica que el método no devuelve ningún valor.'
    correctAnswer: true
    explanation: >-
      El tipo de retorno va antes del nombre; cuando no hay resultado se escribe
      `void`.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "7"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int n = 7;
      Triplicar(n);
      Console.WriteLine(n);

      void Triplicar(int valor) => valor *= 3;
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`21`'
      - id: 'b'
        text: '`3`'
      - id: 'c'
        text: '`7`'
      - id: 'd'
        text: '`0`'
    correctOptionId: 'c'
    explanation: >-
      Un `int` se pasa por valor: el método modifica su copia y `n` no cambia.
  - kind: 'single-choice'
    id: 'q4'
    # check: output "11"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int saldo = 10;
      Sumar(ref saldo);
      Console.WriteLine(saldo);

      void Sumar(ref int valor) => valor++;
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`11`'
      - id: 'b'
        text: '`10`'
      - id: 'c'
        text: '`1`'
      - id: 'd'
        text: 'No compila.'
    correctOptionId: 'a'
    explanation: >-
      Con `ref`, el método trabaja sobre la variable original, así que el
      incremento se conserva.
  - kind: 'single-choice'
    id: 'q5'
    # check: error "CS0177"
    prompt: 'Este programa no compila. ¿Por qué?'
    code: |-
      Calcular(out int x, out int y);
      Console.WriteLine(x + y);

      void Calcular(out int a, out int b)
      {
          a = 1;
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Porque un método solo puede tener un parámetro `out`.'
      - id: 'b'
        text: 'Porque `x` e `y` debían tener un valor antes de la llamada.'
      - id: 'c'
        text: 'Porque un método `void` no admite parámetros `out`.'
      - id: 'd'
        text: 'Porque el método termina sin asignar el parámetro `out` llamado `b`.'
    correctOptionId: 'd'
    explanation: >-
      El método debe asignar todos sus parámetros `out` antes de terminar. No
      hace falta que las variables tengan un valor antes de llamarlo.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "14"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int Calcular(int basico, int extra = 2, int veces = 1) =>
          (basico + extra) * veces;

      Console.WriteLine(Calcular(5, veces: 2));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`7`'
      - id: 'b'
        text: '`14`'
      - id: 'c'
        text: '`12`'
      - id: 'd'
        text: '`10`'
    correctOptionId: 'b'
    explanation: >-
      `extra` se omite y vale 2; el argumento con nombre asigna `veces`. Queda
      (5 + 2) * 2 = 14.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'Dos funciones locales pueden llamarse igual si reciben parámetros distintos.'
    correctAnswer: false
    explanation: >-
      Las funciones locales no se pueden sobrecargar: cada una necesita un
      nombre distinto. La sobrecarga se declara dentro de clases.
  - kind: 'single-choice'
    id: 'q8'
    # check: error "CS8421"
    prompt: 'Este programa no compila. ¿Cuál es la causa?'
    code: |-
      int tasa = 3;
      Console.WriteLine(Aplicar(10));

      static int Aplicar(int monto) => monto * tasa;
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Una función `static` no puede devolver un `int`.'
      - id: 'b'
        text: '`tasa` debe declararse después de la función.'
      - id: 'c'
        text: 'Una función `static` no puede leer la variable `tasa`.'
      - id: 'd'
        text: 'La llamada debe escribirse después de la función.'
    correctOptionId: 'c'
    explanation: >-
      `static` impide usar variables externas: todo debe entrar por parámetros,
      por ejemplo `Aplicar(10, tasa)`.
  - kind: 'single-choice'
    id: 'q9'
    # check: output "24"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int Producto(int n) => n <= 1 ? 1 : n * Producto(n - 1);

      Console.WriteLine(Producto(4));
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`24`'
      - id: 'b'
        text: '`10`'
      - id: 'c'
        text: '`12`'
      - id: 'd'
        text: '`4`'
    correctOptionId: 'a'
    explanation: >-
      Las llamadas se encadenan hasta el caso base: 4 * 3 * 2 * 1 = 24.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Un método recursivo necesita un caso base que detenga las llamadas.'
    correctAnswer: true
    explanation: >-
      Sin caso base las llamadas se acumulan hasta agotar la pila y el programa
      termina.
  - kind: 'true-false'
    id: 'q11'
    # check: output "0"
    prompt: 'Este programa muestra `8`.'
    code: |-
      int total = 0;
      Duplicar(4);
      Console.WriteLine(total);

      int Duplicar(int x) => x * 2;
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      `Duplicar(4)` devuelve 8, pero ese valor se descarta: nadie lo guarda en
      `total`, que sigue en 0.
---
