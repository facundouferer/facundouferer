---
course: 'typescript'
lesson: 'objetos-interfaces-y-alias'
slug: 'autoevaluacion-objetos-interfaces-y-alias'
title: 'Autoevaluación: Objetos, interfaces y alias'
description: 'Doce preguntas sobre type e interface, propiedades opcionales y de solo lectura, extensión de tipos, tipado estructural y propiedades sobrantes.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Cuál es una diferencia entre `type` e `interface`?'
    options:
      - id: 'a'
        text: 'Solo `type` puede describir las propiedades de un objeto.'
      - id: 'b'
        text: '`type` puede nombrar cualquier tipo, como `type Id = number`.'
      - id: 'c'
        text: '`interface` existe en ejecución y `type` no.'
      - id: 'd'
        text: 'Solo `type` admite propiedades opcionales.'
    correctOptionId: 'b'
    explanation: >-
      Para objetos son casi intercambiables, y ambos se borran al ejecutar. Un
      alias puede nombrar cualquier tipo; una `interface` solo describe formas de
      objetos y puede ampliarse declarándola otra vez.
  - kind: 'single-choice'
    id: 'q2'
    # check: output "Yerba: $4200"
    prompt: '¿Qué muestra este programa?'
    code: |-
      function describir(p: { nombre: string; precio: number }): string {
        return `${p.nombre}: $${p.precio}`;
      }

      console.log(describir({ nombre: "Yerba", precio: 4200 }));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`Yerba: $4200`'
      - id: 'b'
        text: '`Yerba: 4200`'
      - id: 'c'
        text: '`nombre: $precio`'
      - id: 'd'
        text: '`Yerba: $$4200`'
    correctOptionId: 'a'
    explanation: >-
      En la plantilla, el primer `$` es un carácter común y `${p.precio}` inserta
      el valor, así que aparece un solo signo delante del número.
  - kind: 'single-choice'
    id: 'q3'
    # check: error "TS2551"
    prompt: '¿Qué ocurre con este código?'
    code: |-
      type Producto = { nombre: string; precio: number };

      const mate: Producto = { nombre: "Mate", precio: 9500 };

      console.log(mate.precoi);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Compila y muestra `undefined`.'
      - id: 'b'
        text: 'Compila y muestra `9500`.'
      - id: 'c'
        text: 'Compila, pero lanza una excepción al ejecutar.'
      - id: 'd'
        text: 'No compila: `precoi` no existe en `Producto`.'
    correctOptionId: 'd'
    explanation: >-
      En JavaScript la errata daría `undefined` en silencio. Al describir la forma
      del objeto, el compilador detecta la propiedad que no existe.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'Una propiedad `readonly` queda protegida también en ejecución: JavaScript impide modificarla.'
    correctAnswer: false
    explanation: >-
      `readonly` es una protección del compilador. Como los tipos se borran, en
      ejecución el objeto sigue siendo modificable.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "undefined\nsin apodo"
    prompt: '¿Qué muestra este programa?'
    code: |-
      interface Usuario {
        nombre: string;
        apodo?: string;
      }

      const usuario: Usuario = { nombre: "Sofía" };

      console.log(usuario.apodo?.toUpperCase());
      console.log(usuario.apodo ?? "sin apodo");
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`sin apodo` y `sin apodo`'
      - id: 'b'
        text: '`null` y `sin apodo`'
      - id: 'c'
        text: '`undefined` y `sin apodo`'
      - id: 'd'
        text: '`undefined` y `undefined`'
    correctOptionId: 'c'
    explanation: >-
      `?.` corta y devuelve `undefined` cuando la propiedad falta. `??` reemplaza
      ese `undefined` por el texto de la derecha.
  - kind: 'single-choice'
    id: 'q6'
    # check: error "TS2540"
    prompt: '¿Cuál es la línea que el compilador rechaza?'
    code: |-
      interface Cuenta {
        readonly id: number;
        titular: string;
      }

      const cuenta: Cuenta = { id: 1, titular: "Ana" };
      cuenta.titular = "Ana Paz";
      cuenta.id = 2;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`cuenta.id = 2;`, porque `id` es de solo lectura.'
      - id: 'b'
        text: '`cuenta.titular = "Ana Paz";`, porque `cuenta` es `const`.'
      - id: 'c'
        text: 'La declaración de `cuenta`, porque `id` no se puede inicializar.'
      - id: 'd'
        text: 'Ninguna: `readonly` solo documenta.'
    correctOptionId: 'a'
    explanation: >-
      `readonly` impide reasignar la propiedad después de crear el objeto (error
      TS2540). `const` impide reasignar la variable, no sus propiedades.
  - kind: 'true-false'
    id: 'q7'
    # check: run
    prompt: 'Este código compila.'
    code: |-
      interface Grupo {
        readonly nombres: string[];
      }

      const grupo: Grupo = { nombres: ["Ana"] };
      grupo.nombres.push("Beto");
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `readonly` impide asignar otro arreglo a `nombres`, pero no modificar el
      arreglo con `push`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué alias logra algo parecido a `interface Admin extends Persona { nivel: number }`?'
    options:
      - id: 'a'
        text: '`type Admin = { Persona; nivel: number };`'
      - id: 'b'
        text: '`type Admin = Persona & { nivel: number };`'
      - id: 'c'
        text: '`type Admin extends Persona = { nivel: number };`'
      - id: 'd'
        text: '`type Admin = Persona, { nivel: number };`'
    correctOptionId: 'b'
    explanation: >-
      `&` (intersección) combina los dos tipos: el resultado tiene las
      propiedades de `Persona` y además `nivel`. `extends` se usa con
      interfaces, no en la declaración de un alias.
  - kind: 'true-false'
    id: 'q9'
    # check: output "Michi"
    prompt: 'Este programa compila y muestra `Michi`, aunque `gato` tiene una propiedad que `ConNombre` no declara.'
    code: |-
      interface ConNombre {
        nombre: string;
      }

      function presentar(x: ConNombre): string {
        return x.nombre;
      }

      const gato = { nombre: "Michi", vidas: 7 };

      console.log(presentar(gato));
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      El tipado es estructural: basta con que el objeto tenga al menos lo que se
      pide. La comprobación de propiedades sobrantes se aplica a los literales
      escritos en el lugar.
  - kind: 'single-choice'
    id: 'q10'
    # check: error "TS2353"
    prompt: '¿Por qué no compila este código?'
    code: |-
      interface Punto {
        x: number;
        y: number;
      }

      const p: Punto = { x: 1, y: 2, z: 3 };
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Porque falta una propiedad obligatoria.'
      - id: 'b'
        text: 'Porque `p` debería declararse con `let`.'
      - id: 'c'
        text: 'Porque las propiedades van separadas con comas en la interfaz.'
      - id: 'd'
        text: 'Porque el literal tiene una propiedad que `Punto` no conoce.'
    correctOptionId: 'd'
    explanation: >-
      Un literal escrito en el lugar se revisa con más rigor para atrapar erratas:
      no admite propiedades de más (TS2353). En un tipo, separar con `;` o `,` es
      válido.
  - kind: 'single-choice'
    id: 'q11'
    # check: error "TS2741"
    prompt: '¿Qué informa el compilador?'
    code: |-
      interface Libro {
        titulo: string;
        paginas: number;
      }

      const libro: Libro = { titulo: "Ficciones" };
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Nada: `paginas` queda en `0`.'
      - id: 'b'
        text: 'Nada: `paginas` queda en `undefined`.'
      - id: 'c'
        text: 'Que falta la propiedad `paginas`, obligatoria en `Libro`.'
      - id: 'd'
        text: 'Que `titulo` no existe en el tipo `Libro`.'
    correctOptionId: 'c'
    explanation: >-
      Todas las propiedades sin `?` son obligatorias; el mensaje TS2741 nombra la
      que falta.
  - kind: 'true-false'
    id: 'q12'
    # check: error "TS2693"
    prompt: 'Este código compila y muestra en la consola la forma del tipo `Producto`.'
    code: |-
      type Producto = { nombre: string };

      console.log(Producto);
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      Un tipo no es un valor: no existe en ejecución, así que no se puede pasar a
      `console.log`.
---
