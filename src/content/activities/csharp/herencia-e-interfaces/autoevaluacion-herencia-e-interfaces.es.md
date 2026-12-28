---
course: 'csharp'
lesson: 'herencia-e-interfaces'
slug: 'autoevaluacion-herencia-e-interfaces'
title: 'Autoevaluación: Herencia e interfaces'
description: 'Once preguntas sobre clases base y derivadas, virtual y override, polimorfismo, clases abstractas y selladas, interfaces y cuándo usar cada una.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "Ana: 7"
    prompt: '¿Qué muestra este programa?'
    code: |-
      var p = new Becario("Ana", 7);
      Console.WriteLine(p.Ficha());

      class Persona
      {
          public Persona(string nombre) => Nombre = nombre;
          public string Nombre { get; }
      }

      class Becario : Persona
      {
          private readonly int mes;

          public Becario(string nombre, int mes) : base(nombre) => this.mes = mes;

          public string Ficha() => $"{Nombre}: {mes}";
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Becario: 7`'
      - id: 'b'
        text: '`Ana: 7`'
      - id: 'c'
        text: '`Persona: Ana`'
      - id: 'd'
        text: 'No compila: `Nombre` no está en `Becario`.'
    correctOptionId: 'b'
    explanation: >-
      `base(nombre)` llama al constructor de `Persona`, y `Becario` hereda la
      propiedad `Nombre`.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "Guau"
    prompt: '¿Qué muestra este programa?'
    code: |-
      Animal mascota = new Perro();
      Console.WriteLine(mascota.Sonido());

      class Animal
      {
          public virtual string Sonido() => "...";
      }

      class Perro : Animal
      {
          public override string Sonido() => "Guau";
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`...`'
      - id: 'b'
        text: '`Animal`'
      - id: 'c'
        text: '`Guau`'
      - id: 'd'
        text: '`...` y `Guau`'
    correctOptionId: 'c'
    explanation: >-
      Aunque la variable sea de tipo `Animal`, un método virtual ejecuta la
      versión del objeto real. Eso es polimorfismo.
  - kind: 'single-choice'
    id: 'q3'
    # check: error "CS0506"
    prompt: 'Este programa no compila. ¿Por qué?'
    code: |-
      class Base
      {
          public string Saludo() => "Hola";
      }

      class Hija : Base
      {
          public override string Saludo() => "Chau";
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: 'Porque `Saludo` de `Base` no está marcado como `virtual`.'
      - id: 'b'
        text: 'Porque una clase derivada no puede agregar métodos.'
      - id: 'c'
        text: 'Porque `Base` debe ser una clase `abstract`.'
      - id: 'd'
        text: 'Porque `override` se escribe en la clase base.'
    correctOptionId: 'a'
    explanation: >-
      Solo se puede redefinir con `override` un método que la base declara como
      `virtual`, `abstract` u `override`.
  - kind: 'true-false'
    id: 'q4'
    # check: error "CS0144"
    prompt: 'Este programa compila sin errores.'
    code: |-
      var v = new Vehiculo();

      abstract class Vehiculo
      {
          public abstract int Ruedas();
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      Una clase `abstract` no se puede instanciar. Hay que crear una derivada
      que implemente `Ruedas`.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "12"
    prompt: '¿Qué muestra este programa?'
    code: |-
      Empleado e = new Jefe();
      Console.WriteLine(e.Dias());

      class Empleado
      {
          public virtual int Dias() => 10;
      }

      class Jefe : Empleado
      {
          public override int Dias() => base.Dias() + 2;
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`10`'
      - id: 'b'
        text: '`2`'
      - id: 'c'
        text: '`102`'
      - id: 'd'
        text: '`12`'
    correctOptionId: 'd'
    explanation: >-
      `base.Dias()` ejecuta la versión de `Empleado` y la derivada suma 2.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'En C#, una clase puede heredar de varias clases base a la vez.'
    correctAnswer: false
    explanation: >-
      Solo se admite una clase base. En cambio, una clase puede implementar
      varias interfaces.
  - kind: 'single-choice'
    id: 'q7'
    # check: output "Vuela\nNada"
    prompt: '¿Qué muestra este programa?'
    code: |-
      var pato = new Pato();
      IVolador v = pato;
      INadador n = pato;
      v.Mover();
      n.Nadar();

      interface IVolador
      {
          void Mover();
      }

      interface INadador
      {
          void Nadar();
      }

      class Pato : IVolador, INadador
      {
          public void Mover() => Console.WriteLine("Vuela");
          public void Nadar() => Console.WriteLine("Nada");
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Vuela` y `Nada`'
      - id: 'b'
        text: '`Nada` y `Vuela`'
      - id: 'c'
        text: 'Solo `Vuela`'
      - id: 'd'
        text: 'No compila: una clase solo implementa una interfaz.'
    correctOptionId: 'a'
    explanation: >-
      `Pato` cumple los dos contratos; cada variable permite usar los miembros
      de su interfaz.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Varios tipos sin relación entre sí deben poder exportarse, sin compartir estado. ¿Qué conviene usar?'
    options:
      - id: 'a'
        text: 'Una clase base común con campos para todos.'
      - id: 'b'
        text: 'Una interfaz que cada tipo implemente.'
      - id: 'c'
        text: 'Una clase `sealed` de la que todos hereden.'
      - id: 'd'
        text: 'Un miembro `static` en cada tipo.'
    correctOptionId: 'b'
    explanation: >-
      Una interfaz expresa una capacidad que pueden tener tipos sin relación,
      y no ocupa la única clase base disponible.
  - kind: 'true-false'
    id: 'q9'
    # check: error "CS0509"
    prompt: 'Este programa compila: `Hija` hereda de una clase `sealed`.'
    code: |-
      sealed class Cerrada
      {
      }

      class Hija : Cerrada
      {
      }
    codeLanguage: 'csharp'
    correctAnswer: false
    explanation: >-
      `sealed` impide que otra clase herede de esa.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Una clase derivada puede usar un miembro `protected` de su clase base.'
    correctAnswer: true
    explanation: >-
      `protected` es accesible para la clase y sus derivadas, pero no para el
      resto del código.
  - kind: 'single-choice'
    id: 'q11'
    # check: error "CS0535"
    prompt: 'Este programa no compila. ¿Cuál es la causa?'
    code: |-
      interface IAviso
      {
          void Enviar(string texto);
          void Borrar();
      }

      class Correo : IAviso
      {
          public void Enviar(string texto) => Console.WriteLine(texto);
      }
    codeLanguage: 'csharp'
    options:
      - id: 'a'
        text: '`Correo` debe declarar `override` en `Enviar`.'
      - id: 'b'
        text: 'Las interfaces no pueden tener dos métodos.'
      - id: 'c'
        text: '`Correo` no implementa `Borrar`.'
      - id: 'd'
        text: '`IAviso` necesita un constructor.'
    correctOptionId: 'c'
    explanation: >-
      Una clase que implementa una interfaz debe implementar todos sus miembros
      sin cuerpo. Las interfaces no usan `override` ni tienen constructores.
---
