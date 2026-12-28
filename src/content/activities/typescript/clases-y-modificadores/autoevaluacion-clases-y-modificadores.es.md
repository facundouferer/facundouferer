---
course: 'typescript'
lesson: 'clases-y-modificadores'
slug: 'autoevaluacion-clases-y-modificadores'
title: 'Autoevaluación: Clases y modificadores'
description: 'Doce preguntas sobre campos, visibilidad, campos privados de JavaScript, implements, clases abstractas, override, static y compatibilidad estructural.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: output "A2 Miel (3)"
    prompt: '¿Qué muestra este programa?'
    code: |-
      class Producto {
        readonly codigo: string;
        nombre: string;
        stock = 0;
        constructor(codigo: string, nombre: string) {
          this.codigo = codigo;
          this.nombre = nombre;
        }
      }

      const p = new Producto("A2", "Miel");
      p.stock += 3;
      console.log(`${p.codigo} ${p.nombre} (${p.stock})`);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`A2 Miel (3)`'
      - id: 'b'
        text: '`A2 Miel (0)`'
      - id: 'c'
        text: '`Miel A2 (3)`'
      - id: 'd'
        text: '`A2 Miel (03)`'
    correctOptionId: 'a'
    explanation: >-
      `stock` empieza en 0 porque el campo tiene ese valor inicial, y `+=` suma 3.
      `codigo` y `nombre` se asignan en el constructor.
  - kind: 'single-choice'
    id: 'q2'
    # check: error "TS2564"
    prompt: 'Con `strict`, ¿qué problema tiene esta clase?'
    code: |-
      class Cuenta {
        titular: string;
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'A toda clase le hace falta un método.'
      - id: 'b'
        text: '`titular` debe llevar `public` delante.'
      - id: 'c'
        text: '`titular` no tiene valor inicial ni se asigna en un constructor.'
      - id: 'd'
        text: 'Los campos de una clase no se anotan.'
    correctOptionId: 'c'
    explanation: >-
      Cada campo debe quedar asignado al construir el objeto (error TS2564).
      `public` es la visibilidad por defecto.
  - kind: 'single-choice'
    id: 'q3'
    # check: error "TS1294"
    prompt: '¿Por qué se rechaza esta clase en un proyecto con `erasableSyntaxOnly`?'
    code: |-
      class Cuenta {
        constructor(private saldo: number) {}
      }
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Porque `private` no existe en TypeScript.'
      - id: 'b'
        text: 'Porque la propiedad de parámetro genera código y no se puede borrar.'
      - id: 'c'
        text: 'Porque un constructor no puede tener el cuerpo vacío.'
      - id: 'd'
        text: 'Porque `saldo` necesita un valor por defecto.'
    correctOptionId: 'b'
    explanation: >-
      El atajo declara y asigna el campo de una vez, así que hay que generar
      código. La alternativa es declarar el campo y asignarlo en el constructor.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'Un campo marcado con `private` es inaccesible desde fuera también en ejecución.'
    correctAnswer: false
    explanation: >-
      `private` es un control del compilador y se borra. Para privacidad real se
      usan los campos `#` de JavaScript.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "50"
    prompt: 'Este archivo se ejecuta con Node. ¿Qué muestra?'
    code: |-
      class Cuenta {
        private saldo = 50;
      }

      const c = new Cuenta();
      // @ts-expect-error: saldo es privado
      console.log(c.saldo);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`undefined`'
      - id: 'b'
        text: 'Un error porque el campo es privado.'
      - id: 'c'
        text: '`0`'
      - id: 'd'
        text: '`50`'
    correctOptionId: 'd'
    explanation: >-
      El comentario silencia el error de tipos, y al borrarse `private` la
      propiedad se lee como cualquier otra.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'Necesitas que un dato quede oculto de verdad en ejecución. ¿Qué declaras?'
    options:
      - id: 'a'
        text: 'Un campo `#clave`.'
      - id: 'b'
        text: 'Un campo `private clave`.'
      - id: 'c'
        text: 'Un campo `protected clave`.'
      - id: 'd'
        text: 'Un campo `readonly clave`.'
    correctOptionId: 'a'
    explanation: >-
      Los campos `#` son de JavaScript y siguen siendo privados al ejecutar.
      `private`, `protected` y `readonly` son controles del compilador.
  - kind: 'true-false'
    id: 'q7'
    # check: run
    prompt: 'Este código compila: un campo `readonly` puede asignarse dentro del constructor.'
    code: |-
      class Libro {
        readonly isbn: string;

        constructor(isbn: string) {
          this.isbn = isbn;
        }
      }
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `readonly` permite asignar en la declaración o en el constructor, y en
      ningún otro lugar.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué hace `class Correo implements Notificador`?'
    options:
      - id: 'a'
        text: 'Copia en `Correo` el código de los métodos de `Notificador`.'
      - id: 'b'
        text: 'Comprueba que `Correo` tenga lo que pide la interfaz, sin heredar nada.'
      - id: 'c'
        text: 'Impide que `Correo` tenga métodos que no estén en la interfaz.'
      - id: 'd'
        text: 'Convierte `Notificador` en la clase base de `Correo`.'
    correctOptionId: 'b'
    explanation: >-
      `implements` solo verifica el contrato. La clase puede tener más miembros,
      y la herencia de código se hace con `extends` entre clases.
  - kind: 'single-choice'
    id: 'q9'
    # check: error "TS2511"
    prompt: '¿Qué ocurre con la última línea?'
    code: |-
      abstract class Figura {
        abstract area(): number;
      }

      const f = new Figura();
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Crea una figura cuya área es `0`.'
      - id: 'b'
        text: 'Crea una figura cuya área es `undefined`.'
      - id: 'c'
        text: 'No compila: una clase abstracta no se puede instanciar.'
      - id: 'd'
        text: 'No compila: falta el constructor.'
    correctOptionId: 'c'
    explanation: >-
      Una clase `abstract` comparte código y obliga a las subclases a completar
      lo que falta; solo ellas se instancian (error TS2511).
  - kind: 'true-false'
    id: 'q10'
    # check: error "TS4113"
    prompt: 'Este código compila, aunque `Base` no tenga un método `saludar`.'
    code: |-
      class Base {}

      class Hija extends Base {
        override saludar(): string {
          return "hola";
        }
      }
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      `override` declara que se reemplaza un método de la clase base. Si no
      existe, el compilador avisa, lo que atrapa erratas y cambios de nombre.
  - kind: 'single-choice'
    id: 'q11'
    # check: output "2"
    prompt: '¿Qué muestra este programa?'
    code: |-
      class Sala {
        static creadas = 0;

        constructor() {
          Sala.creadas++;
        }
      }

      new Sala();
      new Sala();
      console.log(Sala.creadas);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`0`'
      - id: 'b'
        text: '`1`'
      - id: 'c'
        text: '`undefined`'
      - id: 'd'
        text: '`2`'
    correctOptionId: 'd'
    explanation: >-
      `static` pertenece a la clase, no a cada objeto, así que las dos
      construcciones incrementan el mismo contador.
  - kind: 'true-false'
    id: 'q12'
    # check: output "10"
    prompt: 'Este programa compila y muestra `10`, aunque el argumento no se creó con `new Punto`.'
    code: |-
      class Punto {
        x = 0;
        y = 0;
      }

      function distancia(p: Punto): number {
        return Math.hypot(p.x, p.y);
      }

      console.log(distancia({ x: 6, y: 8 }));
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      La comparación es estructural: un objeto con la misma forma se acepta,
      aunque `instanceof Punto` daría `false`.
---
