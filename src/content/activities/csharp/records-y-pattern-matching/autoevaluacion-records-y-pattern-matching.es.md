---
course: 'csharp'
lesson: 'records-y-pattern-matching'
slug: 'autoevaluacion-records-y-pattern-matching'
title: 'Autoevaluación: Records y pattern matching'
description: 'Once preguntas sobre records, igualdad por valor, with, patrones de tipo, propiedad, tupla y lista, y los combinadores and, or, not y when.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "True\nFalse"
    prompt: '¿Qué muestra este programa?'
    code: |-
      var a = new Carta("oro", 7);
      var b = new Carta("oro", 7);

      Console.WriteLine(a == b);
      Console.WriteLine(ReferenceEquals(a, b));

      record Carta(string Palo, int Numero);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`False` y `False`'
      - id: 'b'
        text: '`True` y `True`'
      - id: 'c'
        text: '`True` y `False`'
      - id: 'd'
        text: '`False` y `True`'
    correctOptionId: 'c'
    explanation: >-
      Los records comparan por valor, pero siguen siendo dos objetos distintos.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "Nivel { Puntos = 5 }\nNivel { Puntos = 9 }"
    prompt: '¿Qué muestra este programa?'
    code: |-
      var antes = new Nivel(5);
      var despues = antes with { Puntos = 9 };

      Console.WriteLine(antes);
      Console.WriteLine(despues);

      record Nivel(int Puntos);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Nivel { Puntos = 5 }` y `Nivel { Puntos = 9 }`'
      - id: 'b'
        text: '`Nivel { Puntos = 9 }` y `Nivel { Puntos = 9 }`'
      - id: 'c'
        text: '`5` y `9`'
      - id: 'd'
        text: '`Nivel` y `Nivel`'
    correctOptionId: 'a'
    explanation: >-
      `with` crea una copia modificada sin tocar el original, y los records
      muestran sus propiedades en `ToString`.
  - kind: 'true-false'
    id: 'q3'
    # check: error "CS8852"
    prompt: 'Este programa compila y cambia la coordenada `X` del record.'
    code: |-
      var p = new Punto(1, 2);
      p.X = 10;

      record Punto(int X, int Y);
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      Las propiedades de un record posicional son de solo inicialización. Para
      una variante se usa `p with { X = 10 }`.
  - kind: 'single-choice'
    id: 'q4'
    # check: output "grande"
    prompt: '¿Qué muestra este programa?'
    code: |-
      object dato = new Circulo(8);

      string texto = dato switch
      {
          Circulo { Radio: > 5 } => "grande",
          Circulo => "chico",
          _ => "otro"
      };

      Console.WriteLine(texto);

      record Circulo(int Radio);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`chico`'
      - id: 'b'
        text: '`grande`'
      - id: 'c'
        text: '`otro`'
      - id: 'd'
        text: '`grande` y `chico`'
    correctOptionId: 'b'
    explanation: >-
      El radio 8 cumple el patrón de propiedad `> 5`, y solo se usa la primera
      rama que coincide.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "cuadrado"
    prompt: '¿Qué muestra este programa?'
    code: |-
      var r = new Rect(4, 4);

      string forma = r switch
      {
          Rect(var ancho, var alto) when ancho == alto => "cuadrado",
          Rect { Ancho: > 3 } => "ancho",
          _ => "común"
      };

      Console.WriteLine(forma);

      record Rect(int Ancho, int Alto);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`ancho`'
      - id: 'b'
        text: '`común`'
      - id: 'c'
        text: '`cuadrado` y `ancho`'
      - id: 'd'
        text: '`cuadrado`'
    correctOptionId: 'd'
    explanation: >-
      El patrón posicional con `when` compara los dos valores entre sí. Como es
      la primera rama que coincide, la de `Ancho > 3` no se evalúa.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "de 3 a 9"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int[] datos = [3, 5, 7, 9];

      string resumen = datos switch
      {
          [] => "vacía",
          [var x] => $"solo {x}",
          [var primero, .., var ultimo] => $"de {primero} a {ultimo}"
      };

      Console.WriteLine(resumen);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`solo 3`'
      - id: 'b'
        text: '`de 3 a 7`'
      - id: 'c'
        text: '`de 3 a 9`'
      - id: 'd'
        text: '`vacía`'
    correctOptionId: 'c'
    explanation: >-
      `..` representa cualquier cantidad de elementos, así que se capturan el
      primero y el último.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "medio"
    prompt: '¿Qué muestra este programa?'
    code: |-
      int n = 15;

      string rango = n switch
      {
          < 0 => "negativo",
          >= 10 and < 20 => "medio",
          _ => "otro"
      };

      Console.WriteLine(rango);
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`medio`'
      - id: 'b'
        text: '`negativo`'
      - id: 'c'
        text: '`otro`'
      - id: 'd'
        text: '`medio` y `otro`'
    correctOptionId: 'a'
    explanation: >-
      `and` exige las dos condiciones: 15 está entre 10 y 19.
  - kind: 'true-false'
    id: 'q8'
    # check: output "False"
    prompt: 'Dos records con colecciones que contienen los mismos elementos son iguales, así que este programa muestra `True`.'
    code: |-
      var a = new Grupo(new List<int> { 1 });
      var b = new Grupo(new List<int> { 1 });
      Console.WriteLine(a == b);

      record Grupo(List<int> Ids);
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      De la colección se compara la referencia, no el contenido, y aquí son dos
      listas distintas.
  - kind: 'true-false'
    id: 'q9'
    # check: output "no es PE"
    prompt: 'Este programa muestra `no es PE`.'
    code: |-
      var c = new Cliente("EC");

      if (c is { Pais: not "PE" })
      {
          Console.WriteLine("no es PE");
      }

      record Cliente(string Pais);
    codeLanguage: 'csharp'
    correctAnswer: true
    explanation: >-
      `not` niega el patrón: `"EC"` es distinto de `"PE"`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿En cuál de estos casos conviene más una clase que un record?'
    options:
      - id: 'a'
        text: 'Una coordenada compuesta por dos números.'
      - id: 'b'
        text: 'Una cuenta con identidad propia y un saldo que cambia.'
      - id: 'c'
        text: 'Un dato que se copia con pequeñas variaciones.'
      - id: 'd'
        text: 'Una tasa de cambio que se compara por su contenido.'
    correctOptionId: 'b'
    explanation: >-
      Los records son para datos comparados por valor. Los objetos con identidad
      y estado cambiante se modelan mejor con clases.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'En un `switch` de patrones, las ramas específicas deben ir antes que las generales.'
    correctAnswer: true
    explanation: >-
      Se evalúan en orden; una rama general al principio deja inalcanzables a las
      siguientes y el compilador lo señala.
---
