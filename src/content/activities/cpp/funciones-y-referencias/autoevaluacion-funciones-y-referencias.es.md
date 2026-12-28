---
course: 'cpp'
lesson: 'funciones-y-referencias'
slug: 'autoevaluacion-funciones-y-referencias'
title: 'Autoevaluación: Funciones y referencias'
description: 'Doce preguntas sobre declarar y llamar funciones, paso por valor, referencia y referencia constante, sobrecarga y separación en archivos.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué indica `void` como tipo de retorno de una función?'
    options:
      - id: 'a'
        text: 'Que la función no recibe parámetros.'
      - id: 'b'
        text: 'Que la función no devuelve ningún valor.'
      - id: 'c'
        text: 'Que la función devuelve cero.'
      - id: 'd'
        text: 'Que la función se puede llamar una sola vez.'
    correctOptionId: 'b'
    explanation: >-
      `void` indica que no hay resultado. Los parámetros van entre paréntesis y
      son independientes del tipo de retorno.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'Este programa no compila. ¿Por qué?'
    # check: error "doble"
    code: |-
      #include <iostream>

      int main() {
          std::cout << doble(4) << '\n';
          return 0;
      }

      int doble(int n) {
          return n * 2;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Porque ninguna función puede definirse después de `main`.'
      - id: 'b'
        text: 'Porque `doble` necesita ser `void`.'
      - id: 'c'
        text: 'Porque `doble` se usa antes de estar declarada.'
      - id: 'd'
        text: 'Porque un número literal no se puede pasar como argumento.'
    correctOptionId: 'c'
    explanation: >-
      El compilador lee de arriba abajo. Basta con declarar `int doble(int n);`
      antes de `main`; la definición puede quedar después.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué muestra este programa?'
    # check: output "15 5"
    code: |-
      #include <iostream>

      void sumar_diez(int n) {
          n += 10;
          std::cout << n << ' ';
      }

      int main() {
          int puntos{5};
          sumar_diez(puntos);
          std::cout << puntos << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`15 15`'
      - id: 'b'
        text: '`5 5`'
      - id: 'c'
        text: '`5 15`'
      - id: 'd'
        text: '`15 5`'
    correctOptionId: 'd'
    explanation: >-
      El parámetro se pasa por valor: la función modifica y muestra una copia
      (15), pero `puntos` sigue valiendo 5. Para cambiarlo, el parámetro
      debería ser `int&`.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra este programa?'
    # check: output "0 7"
    code: |-
      #include <iostream>

      void mover(int& origen, int& destino) {
          destino += origen;
          origen = 0;
      }

      int main() {
          int caja{4};
          int bolsa{3};
          mover(caja, bolsa);
          std::cout << caja << ' ' << bolsa << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`0 7`'
      - id: 'b'
        text: '`4 3`'
      - id: 'c'
        text: '`4 7`'
      - id: 'd'
        text: '`0 3`'
    correctOptionId: 'a'
    explanation: >-
      Los dos parámetros son referencias: la función trabaja sobre las variables
      de `main`. Primero suma 4 a `bolsa` y después pone `caja` en 0.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Una referencia puede reasignarse más adelante para que nombre a otro objeto.'
    correctAnswer: false
    explanation: >-
      Una referencia debe inicializarse y queda ligada a ese objeto. Asignarle
      algo cambia el valor del objeto, no a cuál se refiere.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'Una función solo va a leer un texto muy largo. ¿Qué parámetro conviene?'
    options:
      - id: 'a'
        text: '`std::string texto`'
      - id: 'b'
        text: '`std::string& texto`'
      - id: 'c'
        text: '`const std::string& texto`'
      - id: 'd'
        text: '`const std::string texto`'
    correctOptionId: 'c'
    explanation: >-
      `const std::string&` evita la copia y promete no modificar el original.
      Sin `&` se copia el texto, y sin `const` la función podría cambiarlo.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'Este programa compila y muestra `Hola, Linus`.'
    # check: prints "Hola, Linus"
    code: |-
      #include <iostream>
      #include <string>

      void saludar(const std::string& nombre) {
          std::cout << "Hola, " << nombre << '\n';
      }

      int main() {
          saludar("Linus");
          return 0;
      }
    codeLanguage: 'cpp'
    correctAnswer: true
    explanation: >-
      Una referencia constante también acepta valores temporales, como el texto
      `"Linus"`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Este programa no compila. ¿Cuál es la causa?'
    # check: error "nombre"
    code: |-
      #include <string>

      void cambiar(const std::string& nombre) {
          nombre = "otro";
      }

      int main() {
          std::string actual{"Ada"};
          cambiar(actual);
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Una referencia constante no permite modificar el objeto.'
      - id: 'b'
        text: '`actual` debería declararse `const`.'
      - id: 'c'
        text: 'Una función `void` no puede recibir referencias.'
      - id: 'd'
        text: 'No se puede asignar un texto a un `std::string`.'
    correctOptionId: 'a'
    explanation: >-
      `const std::string&` sirve para leer sin copiar. Para modificar el
      original, el parámetro debe ser `std::string&`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué muestra este programa?'
    # check: output "9 12"
    code: |-
      #include <iostream>

      int area(int lado) {
          return lado * lado;
      }

      int area(int base, int altura) {
          return base * altura;
      }

      int main() {
          std::cout << area(3) << ' ' << area(3, 4) << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`9 9`'
      - id: 'b'
        text: '`9 12`'
      - id: 'c'
        text: '`6 7`'
      - id: 'd'
        text: '`12 12`'
    correctOptionId: 'b'
    explanation: >-
      Hay sobrecarga: el compilador elige la versión según los argumentos. Con
      uno calcula el cuadrado; con dos, base por altura.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué muestra este programa?'
    # check: output "25 21"
    code: |-
      #include <iostream>

      int total(int precio, int envio = 5) {
          return precio + envio;
      }

      int main() {
          std::cout << total(20) << ' ' << total(20, 1) << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`20 21`'
      - id: 'b'
        text: '`25 25`'
      - id: 'c'
        text: '`25 26`'
      - id: 'd'
        text: '`25 21`'
    correctOptionId: 'd'
    explanation: >-
      El valor por defecto se usa solo cuando no se pasa el argumento. En la
      segunda llamada, `envio` vale 1 en lugar de 5.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'Un proyecto tiene `main.cpp`, `calculos.cpp` y `calculos.hpp`. ¿Qué pasa si se compila solo `main.cpp`?'
    options:
      - id: 'a'
        text: 'El enlazador informa que las funciones de `calculos.cpp` están sin definir.'
      - id: 'b'
        text: 'La cabecera trae automáticamente las definiciones de `calculos.cpp`.'
      - id: 'c'
        text: 'El programa se genera, pero las funciones no hacen nada.'
      - id: 'd'
        text: 'El compilador busca solo el `.cpp` con el mismo nombre que la cabecera.'
    correctOptionId: 'a'
    explanation: >-
      La cabecera solo declara. Las definiciones están en `calculos.cpp`, que
      debe compilarse junto con `main.cpp`.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'Es seguro que una función devuelva una referencia a una variable local suya.'
    correctAnswer: false
    explanation: >-
      La variable local desaparece al terminar la función, así que la
      referencia quedaría apuntando a algo que ya no existe.
---
