---
course: 'typescript'
lesson: 'tipos-utilitarios'
slug: 'autoevaluacion-tipos-utilitarios'
title: 'Autoevaluación: Tipos utilitarios'
description: 'Doce preguntas sobre keyof y acceso indexado, Partial, Readonly, Pick, Omit, Record, filtros de uniones, ReturnType y satisfies.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    # check: compile
    prompt: '¿Qué tipo es `Clave`?'
    code: |-
      interface Producto {
        nombre: string;
        precio: number;
      }

      type Clave = keyof Producto;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`string | number`'
      - id: 'b'
        text: '`Producto`'
      - id: 'c'
        text: '`"nombre" | "precio"`'
      - id: 'd'
        text: '`string[]`'
    correctOptionId: 'c'
    explanation: >-
      `keyof` da la unión de los nombres de propiedad, no los tipos de sus
      valores.
  - kind: 'single-choice'
    id: 'q2'
    # check: compile
    prompt: '¿Qué tipo es `Precio`?'
    code: |-
      interface Producto {
        nombre: string;
        precio: number;
      }

      type Precio = Producto["precio"];
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`number`'
      - id: 'b'
        text: '`"precio"`'
      - id: 'c'
        text: '`{ precio: number }`'
      - id: 'd'
        text: '`string | number`'
    correctOptionId: 'a'
    explanation: >-
      El acceso indexado `T["prop"]` es el tipo de esa propiedad. El objeto de
      una sola propiedad se obtendría con `Pick`.
  - kind: 'single-choice'
    id: 'q3'
    # check: output "{ id: 1, nombre: 'Ana Paz' }"
    prompt: '¿Qué muestra este programa?'
    code: |-
      interface Usuario {
        id: number;
        nombre: string;
      }

      function actualizar(u: Usuario, cambios: Partial<Usuario>): Usuario {
        return { ...u, ...cambios };
      }

      console.log(actualizar({ id: 1, nombre: "Ana" }, { nombre: "Ana Paz" }));
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`{ nombre: ''Ana Paz'' }`'
      - id: 'b'
        text: '`{ id: 1, nombre: ''Ana'' }`'
      - id: 'c'
        text: '`{ id: undefined, nombre: ''Ana Paz'' }`'
      - id: 'd'
        text: '`{ id: 1, nombre: ''Ana Paz'' }`'
    correctOptionId: 'd'
    explanation: >-
      `Partial` permite pasar solo algunas propiedades. La propagación copia el
      usuario y después pisa `nombre`; `id` se conserva.
  - kind: 'true-false'
    id: 'q4'
    # check: run
    prompt: 'Este código compila, porque `Readonly` solo protege el primer nivel.'
    code: |-
      type Ficha = { datos: { puntos: number } };

      const ficha: Readonly<Ficha> = { datos: { puntos: 1 } };
      ficha.datos.puntos = 2;
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      No se puede reasignar `ficha.datos`, pero el objeto anidado no quedó de
      solo lectura.
  - kind: 'single-choice'
    id: 'q5'
    # check: output "{ id: 1, clave: 'x' }"
    prompt: '¿Qué muestra este programa?'
    code: |-
      const cuenta = { id: 1, clave: "x" };

      const publica: Omit<typeof cuenta, "clave"> = cuenta;
      console.log(publica);
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: '`{ id: 1 }`'
      - id: 'b'
        text: '`{ id: 1, clave: ''x'' }`'
      - id: 'c'
        text: '`{ id: 1, clave: undefined }`'
      - id: 'd'
        text: 'Nada: no compila.'
    correctOptionId: 'b'
    explanation: >-
      `Omit` cambia el tipo, no el objeto. Para quitar el dato hay que crear otro
      objeto, por ejemplo con desestructuración y rest.
  - kind: 'single-choice'
    id: 'q6'
    # check: error "TS2741"
    prompt: '¿Por qué no compila este código?'
    code: |-
      const visitas: Record<"inicio" | "blog", number> = { inicio: 10 };
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Porque `Record` solo admite claves de tipo `string`.'
      - id: 'b'
        text: 'Porque los valores de un `Record` deben ser textos.'
      - id: 'c'
        text: 'Porque falta la clave `blog`.'
      - id: 'd'
        text: 'Porque un `Record` no puede declararse con `const`.'
    correctOptionId: 'c'
    explanation: >-
      Un `Record` con una unión de claves exige todas ellas.
  - kind: 'true-false'
    id: 'q7'
    # check: error "TS2322"
    prompt: '`Editable` admite el valor `"eliminado"`, así que este código compila.'
    code: |-
      type Estado = "borrador" | "publicado";

      type Editable = Extract<Estado, "borrador" | "eliminado">;

      const e: Editable = "eliminado";
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      `Extract` deja solo los miembros de `Estado` que coinciden: queda
      `"borrador"`. No agrega valores que `Estado` no tenía.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Cuál es el resultado de `NonNullable<string | null | undefined>`?'
    options:
      - id: 'a'
        text: '`string`'
      - id: 'b'
        text: '`string | undefined`'
      - id: 'c'
        text: '`null | undefined`'
      - id: 'd'
        text: '`never`'
    correctOptionId: 'a'
    explanation: >-
      `NonNullable` elimina tanto `null` como `undefined` de la unión.
  - kind: 'single-choice'
    id: 'q9'
    # check: compile
    prompt: '¿Qué es el tipo `Pedido`?'
    code: |-
      function crearPedido(cliente: string, total: number) {
        return { cliente, total };
      }

      type Pedido = ReturnType<typeof crearPedido>;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'La tupla de los parámetros, `[string, number]`.'
      - id: 'b'
        text: 'El tipo de la función completa.'
      - id: 'c'
        text: '`"crearPedido"`'
      - id: 'd'
        text: '`{ cliente: string; total: number }`'
    correctOptionId: 'd'
    explanation: >-
      `ReturnType` toma lo que devuelve la función. La tupla de parámetros la da
      `Parameters`, y `typeof` obtiene el tipo de la función desde su valor.
  - kind: 'true-false'
    id: 'q10'
    # check: output "A"
    prompt: 'Este programa compila, porque `satisfies` conserva que `inicio` es un texto.'
    code: |-
      const paginas = {
        inicio: "a",
        total: 3,
      } satisfies Record<string, string | number>;

      console.log(paginas.inicio.toUpperCase());
    codeLanguage: 'typescript'
    correctAnswer: true
    explanation: >-
      `satisfies` comprueba el valor contra el tipo sin cambiar el inferido. Con
      una anotación `Record<string, string | number>`, cada lectura sería una
      unión.
  - kind: 'single-choice'
    id: 'q11'
    # check: compile
    prompt: '¿Qué propiedades tiene `Acceso`?'
    code: |-
      interface Cuenta {
        id: number;
        correo: string;
        clave: string;
      }

      type Acceso = Pick<Cuenta, "correo" | "clave">;
    codeLanguage: 'typescript'
    options:
      - id: 'a'
        text: 'Solo `id`.'
      - id: 'b'
        text: '`correo` y `clave`.'
      - id: 'c'
        text: '`id`, `correo` y `clave`, todas opcionales.'
      - id: 'd'
        text: '`correo` y `clave`, ambas opcionales.'
    correctOptionId: 'b'
    explanation: >-
      `Pick` conserva las propiedades elegidas tal como son. `Omit` haría lo
      contrario y `Partial` sería quien las vuelve opcionales.
  - kind: 'true-false'
    id: 'q12'
    # check: error "TS2345"
    prompt: 'La última línea compila y devuelve `undefined`.'
    code: |-
      interface Producto {
        nombre: string;
      }

      function leer<K extends keyof Producto>(p: Producto, clave: K): Producto[K] {
        return p[clave];
      }

      leer({ nombre: "Mate" }, "stock");
    codeLanguage: 'typescript'
    correctAnswer: false
    explanation: >-
      `K` está restringido a las claves de `Producto`, así que `"stock"` es un
      error de compilación.
---
