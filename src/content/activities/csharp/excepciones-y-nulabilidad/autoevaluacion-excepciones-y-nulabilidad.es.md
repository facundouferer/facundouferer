---
course: 'csharp'
lesson: 'excepciones-y-nulabilidad'
slug: 'autoevaluacion-excepciones-y-nulabilidad'
title: 'Autoevaluación: Excepciones y nulabilidad'
description: 'Doce preguntas sobre try, catch y finally, lanzar y relanzar excepciones, using, tipos anulables y los operadores de nulos.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "formato\nfin"
    prompt: '¿Qué muestra este programa?'
    code: |-
      try
      {
          int n = int.Parse("diez");
          Console.WriteLine(n);
      }
      catch (FormatException)
      {
          Console.WriteLine("formato");
      }
      finally
      {
          Console.WriteLine("fin");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`formato` y `fin`'
      - id: 'b'
        text: 'Solo `formato`'
      - id: 'c'
        text: '`0` y `fin`'
      - id: 'd'
        text: 'Solo `fin`'
    correctOptionId: 'a'
    explanation: >-
      `Parse` lanza `FormatException`, así que se salta el `WriteLine(n)`, se
      ejecuta el `catch` y después el `finally`.
  - kind: 'true-false'
    id: 'q2'
    # check: output "2\nfin"
    prompt: 'El bloque `finally` solo se ejecuta cuando hubo una excepción, así que este programa muestra solo `2`.'
    code: |-
      try
      {
          Console.WriteLine(10 / 5);
      }
      finally
      {
          Console.WriteLine("fin");
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      `finally` se ejecuta haya o no fallo: se muestran `2` y `fin`.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "cero"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int d = 0;

      try
      {
          Console.WriteLine(10 / d);
      }
      catch (DivideByZeroException)
      {
          Console.WriteLine("cero");
      }
      catch (Exception)
      {
          Console.WriteLine("otro");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`otro`'
      - id: 'b'
        text: '`cero` y `otro`'
      - id: 'c'
        text: '`cero`'
      - id: 'd'
        text: '`0`'
    correctOptionId: 'c'
    explanation: >-
      Solo se ejecuta el primer `catch` que corresponde. Por eso los tipos
      específicos van antes que `Exception`.
  - kind: 'single-choice'
    id: 'q4'
    # check: output "Saldo insuficiente"
    prompt: '¿Qué muestra este programa?'
    code: |-
      try
      {
          Retirar(50, 80);
      }
      catch (SaldoException e)
      {
          Console.WriteLine(e.Message);
      }

      void Retirar(int saldo, int monto)
      {
          if (monto > saldo)
          {
              throw new SaldoException("Saldo insuficiente");
          }
          Console.WriteLine(saldo - monto);
      }

      class SaldoException : Exception
      {
          public SaldoException(string mensaje) : base(mensaje)
          {
          }
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`-30`'
      - id: 'b'
        text: '`Saldo insuficiente`'
      - id: 'c'
        text: '`SaldoException`'
      - id: 'd'
        text: 'No muestra nada.'
    correctOptionId: 'b'
    explanation: >-
      `throw` corta el método. El mensaje pasado a `base(...)` es el que
      devuelve `Message`.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Dentro de un `catch` quieres que la excepción siga subiendo sin perder su rastro original. ¿Qué escribes?'
    options:
      - id: 'a'
        text: '`throw e;`'
      - id: 'b'
        text: '`return e;`'
      - id: 'c'
        text: '`break;`'
      - id: 'd'
        text: '`throw;`'
    correctOptionId: 'd'
    explanation: >-
      `throw;` relanza conservando el rastro; `throw e;` lo reinicia desde esa
      línea.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "Abre\nUsa\nCierra\nFuera"
    prompt: '¿En qué orden muestra las líneas este programa?'
    code: |-
      using (var r = new Recurso())
      {
          Console.WriteLine("Usa");
      }
      Console.WriteLine("Fuera");

      class Recurso : IDisposable
      {
          public Recurso() => Console.WriteLine("Abre");
          public void Dispose() => Console.WriteLine("Cierra");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Abre`, `Usa`, `Cierra`, `Fuera`'
      - id: 'b'
        text: '`Abre`, `Usa`, `Fuera`, `Cierra`'
      - id: 'c'
        text: '`Usa`, `Abre`, `Cierra`, `Fuera`'
      - id: 'd'
        text: '`Abre`, `Cierra`, `Usa`, `Fuera`'
    correctOptionId: 'a'
    explanation: >-
      `using` llama a `Dispose` al salir de su bloque, antes de seguir con lo
      que viene después.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "0\nInvitado"
    prompt: '¿Qué muestra este programa?'
    code: |-
      string? alias = null;
      Console.WriteLine(alias?.Length ?? 0);
      alias ??= "Invitado";
      Console.WriteLine(alias);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`null` e `Invitado`'
      - id: 'b'
        text: '`0` y `null`'
      - id: 'c'
        text: '`0` e `Invitado`'
      - id: 'd'
        text: 'Se detiene con `NullReferenceException`.'
    correctOptionId: 'c'
    explanation: >-
      `?.` devuelve `null` en lugar de fallar y `??` lo reemplaza por 0. `??=`
      asigna porque la variable era `null`.
  - kind: 'true-false'
    id: 'q8'
    # check: error "NullReferenceException"
    prompt: 'El operador `!` hace que este programa muestre `0` sin fallar.'
    code: |-
      string? texto = null;
      Console.WriteLine(texto!.Length);
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      `!` solo silencia la advertencia del compilador. En ejecución el valor
      sigue siendo `null` y lanza `NullReferenceException`.
  - kind: 'true-false'
    id: 'q9'
    # check: output "sin dato"
    prompt: 'Este programa muestra `sin dato`.'
    code: |-
      int? edad = null;

      if (edad.HasValue)
      {
          Console.WriteLine(edad.Value);
      }
      else
      {
          Console.WriteLine("sin dato");
      }
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      Un `int?` puede valer `null`, y entonces `HasValue` es `False`.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Para texto mal escrito por una persona, `int.TryParse` es preferible a capturar la excepción de `int.Parse`.'
    correctAnswer: true
    explanation: >-
      Es un caso esperable y `TryParse` lo informa con un `bool`, sin usar
      excepciones para el flujo normal.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Dónde conviene capturar una excepción?'
    options:
      - id: 'a'
        text: 'En cada método, con un `catch` vacío.'
      - id: 'b'
        text: 'Donde se pueda hacer algo útil con ella.'
      - id: 'c'
        text: 'Siempre al principio del programa, con `Exception`.'
      - id: 'd'
        text: 'En ningún sitio: hay que dejar que termine.'
    correctOptionId: 'b'
    explanation: >-
      Pedir otro dato, usar un valor alternativo o informar son acciones útiles.
      Si no hay nada que hacer, es mejor dejar que la excepción suba.
  - kind: 'single-choice'
    id: 'q12'
    # check: output "monto"
    prompt: '¿Qué muestra este programa?'
    code: |-
      try
      {
          Cobrar(0);
      }
      catch (ArgumentOutOfRangeException e)
      {
          Console.WriteLine(e.ParamName);
      }

      void Cobrar(int monto)
      {
          ArgumentOutOfRangeException.ThrowIfNegativeOrZero(monto);
          Console.WriteLine("cobrado");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`cobrado`'
      - id: 'b'
        text: '`0`'
      - id: 'c'
        text: '`ArgumentOutOfRangeException`'
      - id: 'd'
        text: '`monto`'
    correctOptionId: 'd'
    explanation: >-
      El cero no es válido, así que la ayuda lanza la excepción antes de mostrar
      `cobrado`, y `ParamName` es el nombre del parámetro.
---
