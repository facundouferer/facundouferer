---
course: 'csharp'
lesson: 'clases-y-objetos'
slug: 'autoevaluacion-clases-y-objetos'
title: 'Autoevaluación: Clases y objetos'
description: 'Once preguntas sobre clases y objetos, propiedades y constructores, encapsulamiento, sobrecarga, referencias y miembros estáticos.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 13
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Cuál es la relación entre una clase y un objeto?'
    options:
      - id: 'a'
        text: 'La clase es una copia del objeto que se crea al asignarlo.'
      - id: 'b'
        text: 'El objeto es el molde y la clase es cada cosa creada con él.'
      - id: 'c'
        text: 'La clase es el molde y el objeto es cada instancia creada con `new`.'
      - id: 'd'
        text: 'Son lo mismo cuando la clase tiene un constructor.'
    correctOptionId: 'c'
    explanation: >-
      De una misma clase se pueden crear muchos objetos, cada uno con su propio
      estado.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "Rex tiene 3"
    prompt: '¿Qué muestra este programa?'
    code: |-
      var mascota = new Mascota("Rex", 3);
      Console.WriteLine(mascota.Resumen());

      class Mascota
      {
          public string Nombre { get; }
          public int Edad { get; }

          public Mascota(string nombre, int edad)
          {
              Nombre = nombre;
              Edad = edad;
          }

          public string Resumen() => $"{Nombre} tiene {Edad}";
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Rex tiene 3`'
      - id: 'b'
        text: '`Nombre tiene Edad`'
      - id: 'c'
        text: '`Mascota`'
      - id: 'd'
        text: '`Rex tiene 0`'
    correctOptionId: 'a'
    explanation: >-
      El constructor guarda los argumentos en las propiedades y `Resumen` las
      interpola.
  - kind: 'single-choice'
    id: 'q3'
    # check: error "CS0272"
    prompt: 'Este programa no compila. ¿Por qué?'
    code: |-
      var marcador = new Marcador();
      marcador.Puntos = 10;
      Console.WriteLine(marcador.Puntos);

      class Marcador
      {
          public int Puntos { get; private set; }
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Porque `Puntos` no tiene un valor inicial.'
      - id: 'b'
        text: 'Porque la clase no tiene constructor propio.'
      - id: 'c'
        text: 'Porque las clases deben escribirse antes de las instrucciones.'
      - id: 'd'
        text: 'Porque solo la clase puede modificar `Puntos`.'
    correctOptionId: 'd'
    explanation: >-
      Con `private set` la propiedad se lee desde fuera, pero solo la clase la
      cambia. Para modificarla habría que ofrecer un método.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'Una propiedad `{ get; init; }` puede asignarse al crear el objeto y luego queda fija.'
    correctAnswer: true
    explanation: >-
      `init` permite usarla en el inicializador de objeto o en el constructor,
      pero no después.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "False\n50"
    prompt: '¿Qué muestra este programa?'
    code: |-
      var caja = new Caja();
      caja.Depositar(50);
      Console.WriteLine(caja.Retirar(80));
      Console.WriteLine(caja.Saldo);

      class Caja
      {
          public int Saldo { get; private set; }

          public void Depositar(int monto) => Saldo += monto;

          public bool Retirar(int monto)
          {
              if (monto > Saldo)
              {
                  return false;
              }
              Saldo -= monto;
              return true;
          }
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`True` y `-30`'
      - id: 'b'
        text: '`False` y `50`'
      - id: 'c'
        text: '`False` y `0`'
      - id: 'd'
        text: '`True` y `50`'
    correctOptionId: 'b'
    explanation: >-
      El método rechaza retirar más de lo disponible: devuelve `False` y sale
      antes de tocar el saldo.
  - kind: 'single-choice'
    id: 'q6'
    # check: output "16\n12"
    prompt: '¿Qué muestra este programa?'
    code: |-
      var a = new Marco(4);
      var b = new Marco(2, 6);
      Console.WriteLine(a.Area());
      Console.WriteLine(b.Area());

      class Marco
      {
          private readonly int ancho;
          private readonly int alto;

          public Marco(int ancho, int alto)
          {
              this.ancho = ancho;
              this.alto = alto;
          }

          public Marco(int lado) : this(lado, lado)
          {
          }

          public int Area() => ancho * alto;
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`8` y `12`'
      - id: 'b'
        text: '`16` y `8`'
      - id: 'c'
        text: '`16` y `12`'
      - id: 'd'
        text: '`4` y `12`'
    correctOptionId: 'c'
    explanation: >-
      `: this(lado, lado)` llama al otro constructor, así que el primer marco es
      de 4 por 4. El segundo es de 2 por 6.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "2"
    prompt: '¿Qué muestra este programa?'
    code: |-
      var x = new Contador();
      var y = x;
      x.Sumar();
      y.Sumar();
      Console.WriteLine(x.Valor);

      class Contador
      {
          public int Valor { get; private set; }
          public void Sumar() => Valor++;
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`0`'
      - id: 'b'
        text: '`1`'
      - id: 'c'
        text: '`4`'
      - id: 'd'
        text: '`2`'
    correctOptionId: 'd'
    explanation: >-
      `y = x` no copia el objeto: las dos variables apuntan al mismo, que recibe
      las dos sumas.
  - kind: 'true-false'
    id: 'q8'
    # check: output "3"
    prompt: 'Este programa muestra `1`.'
    code: |-
      var a = new Ficha();
      var b = new Ficha();
      var c = new Ficha();
      Console.WriteLine(Ficha.Creadas);

      class Ficha
      {
          public static int Creadas { get; private set; }
          public Ficha() => Creadas++;
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      Un miembro `static` pertenece a la clase, así que las tres construcciones
      comparten el contador y se muestra 3.
  - kind: 'true-false'
    id: 'q9'
    # check: error "CS0122"
    prompt: 'Este programa compila, aunque `saldo` sea un campo `private`.'
    code: |-
      var cuenta = new Cuenta();
      cuenta.saldo = 100;

      class Cuenta
      {
          private int saldo;
          public int Saldo => saldo;
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      Un campo privado solo es accesible dentro de su clase. Así se encapsula el
      estado.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Un constructor tiene el mismo nombre que la clase y no declara tipo de retorno.'
    correctAnswer: true
    explanation: >-
      Su función es dejar el objeto en un estado válido al crearlo con `new`.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Cuál es el principal motivo para encapsular el estado de un objeto?'
    options:
      - id: 'a'
        text: 'Ejecutar el programa más rápido al evitar las propiedades.'
      - id: 'b'
        text: 'Impedir que el código de fuera rompa las reglas de los datos.'
      - id: 'c'
        text: 'Permitir que una variable cambie de tipo cuando haga falta.'
      - id: 'd'
        text: 'Evitar tener que escribir un constructor para la clase.'
    correctOptionId: 'b'
    explanation: >-
      Con el estado privado, todo cambio pasa por operaciones que pueden
      validarlo, como rechazar un saldo negativo.
---
