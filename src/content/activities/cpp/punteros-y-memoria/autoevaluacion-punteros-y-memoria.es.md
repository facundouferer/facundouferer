---
course: 'cpp'
lesson: 'punteros-y-memoria'
slug: 'autoevaluacion-punteros-y-memoria'
title: 'Autoevaluación: Punteros y memoria'
description: 'Doce preguntas sobre direcciones, punteros y nullptr, punteros a const, arreglos, memoria dinámica y los errores de new y delete a mano.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'En `int* p{&total};`, ¿qué hace el operador `&`?'
    options:
      - id: 'a'
        text: 'Copia el valor de `total` dentro de `p`.'
      - id: 'b'
        text: 'Obtiene la dirección de `total`.'
      - id: 'c'
        text: 'Libera la memoria de `total`.'
      - id: 'd'
        text: 'Convierte `total` en una constante.'
    correctOptionId: 'b'
    explanation: >-
      `&` obtiene la dirección del objeto y el puntero la guarda. Para acceder
      al objeto apuntado se usa `*`.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    # check: output "8 8"
    code: |-
      #include <iostream>

      int main() {
          int nivel{3};
          int* p{&nivel};
          *p = *p + 5;

          std::cout << nivel << ' ' << *p << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`3 8`'
      - id: 'b'
        text: '`3 3`'
      - id: 'c'
        text: '`8 8`'
      - id: 'd'
        text: '`8 3`'
    correctOptionId: 'c'
    explanation: >-
      `*p` es el propio objeto `nivel`, no una copia: al modificarlo, los dos
      accesos ven 8.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'Este programa muestra `sin dato`.'
    # check: prints "sin dato"
    code: |-
      #include <iostream>

      int main() {
          const int* actual{nullptr};

          if (actual == nullptr) {
              std::cout << "sin dato\n";
          } else {
              std::cout << *actual << '\n';
          }
          return 0;
      }
    codeLanguage: 'cpp'
    correctAnswer: true
    explanation: >-
      `nullptr` indica que no apunta a nada. Como se comprueba antes de
      desreferenciar, se toma la primera rama sin peligro.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Este programa no compila. ¿Por qué?'
    # check: error "read-only"
    code: |-
      int main() {
          int stock{5};
          const int* vista{&stock};
          *vista = 6;
          return stock;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Porque `stock` no se declaró con `const`.'
      - id: 'b'
        text: 'Porque un puntero a `const` no puede guardar direcciones.'
      - id: 'c'
        text: 'Porque `return` no puede devolver `stock`.'
      - id: 'd'
        text: 'Porque a través de un `const int*` no se puede modificar el objeto.'
    correctOptionId: 'd'
    explanation: >-
      `const int*` permite leer el `int`, pero no cambiarlo por medio de ese
      puntero. El objeto en sí no necesita ser `const`.
  - kind: 'true-false'
    id: 'q5'
    prompt: '`int* const p` es un puntero que no puede cambiar de destino.'
    correctAnswer: true
    explanation: >-
      Ahí el `const` protege al puntero. En `const int*`, en cambio, protege el
      `int` apuntado.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Cuándo conviene un puntero en lugar de una referencia?'
    options:
      - id: 'a'
        text: 'Cuando puede no haber ningún objeto al que apuntar.'
      - id: 'b'
        text: 'Cuando siempre hay un objeto y no va a cambiar.'
      - id: 'c'
        text: 'Cuando se quiere copiar el objeto completo.'
      - id: 'd'
        text: 'Cuando el objeto es de tipo `int`.'
    correctOptionId: 'a'
    explanation: >-
      Una referencia siempre nombra un objeto y no se reasigna. Un puntero
      puede valer `nullptr` o pasar a apuntar a otro objeto.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra este programa?'
    # check: output "6 8 10"
    code: |-
      #include <iostream>

      int main() {
          const int datos[4]{2, 6, 8, 10};
          const int* p{datos};
          p = p + 1;

          std::cout << *p << ' ' << p[1] << ' ' << *(p + 2) << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`2 6 8`'
      - id: 'b'
        text: '`3 6 8`'
      - id: 'c'
        text: '`6 8 10`'
      - id: 'd'
        text: '`6 6 8`'
    correctOptionId: 'c'
    explanation: >-
      Después de avanzar, `p` apunta al 6. `p[1]` es el siguiente elemento y
      `*(p + 2)` está dos posiciones más adelante.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Hasta cuándo vive un objeto creado con `new`?'
    options:
      - id: 'a'
        text: 'Hasta que termina el bloque donde se declaró el puntero.'
      - id: 'b'
        text: 'Hasta que se libera con `delete`.'
      - id: 'c'
        text: 'Hasta la siguiente llamada a `new`.'
      - id: 'd'
        text: 'Hasta que el puntero cambia de destino.'
    correctOptionId: 'b'
    explanation: >-
      La memoria dinámica no se libera sola. Si el puntero desaparece o cambia
      de destino sin `delete`, hay una fuga.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué problema tiene esta función cuando `limite` es mayor que 100?'
    # check: compile
    code: |-
      bool procesar(int limite) {
          int* buffer{new int[100]{}};
          if (limite > 100) {
              return false;
          }
          delete[] buffer;
          return true;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Una doble liberación.'
      - id: 'b'
        text: 'No compila: falta un `else`.'
      - id: 'c'
        text: 'Desreferencia un puntero nulo.'
      - id: 'd'
        text: 'Una fuga de memoria: sale sin llegar al `delete[]`.'
    correctOptionId: 'd'
    explanation: >-
      Cada `new` exige su `delete` en todos los caminos posibles. El `return`
      temprano deja el arreglo sin liberar.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Cuál es el problema de este programa?'
    # check: skip "undefined behavior: double delete"
    code: |-
      int main() {
          int* p{new int{1}};
          int* q{p};
          delete p;
          delete q;
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Se libera dos veces el mismo objeto: comportamiento indefinido.'
      - id: 'b'
        text: 'Hay una fuga porque `q` nunca se libera.'
      - id: 'c'
        text: 'No compila porque dos punteros no pueden compartir dirección.'
      - id: 'd'
        text: 'Ninguno: cada puntero tiene su propio objeto y su `delete`.'
    correctOptionId: 'a'
    explanation: >-
      Copiar un puntero copia la dirección, no el objeto: hay un solo `new` y
      dos `delete`.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'La memoria reservada con `new int[10]` se libera con `delete`, sin corchetes.'
    correctAnswer: false
    explanation: >-
      Para los arreglos se usan `new[]` y `delete[]`. Mezclarlos es uno de los
      errores de la gestión manual.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿Qué tipo de variable es `b` en `int* a, b;`?'
    options:
      - id: 'a'
        text: 'Un puntero a `int`, igual que `a`.'
      - id: 'b'
        text: 'Una referencia a `a`.'
      - id: 'c'
        text: 'Un `int`.'
      - id: 'd'
        text: 'Un arreglo de `int`.'
    correctOptionId: 'c'
    explanation: >-
      El `*` pertenece solo a `a`. Por eso conviene declarar una variable por
      línea.
---
