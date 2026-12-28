---
course: 'cpp'
lesson: 'condicionales-y-bucles'
slug: 'autoevaluacion-condicionales-y-bucles'
title: 'Autoevaluación: Condicionales y bucles'
description: 'Doce preguntas sobre condiciones, if y switch, while, do while y for, break y continue, y la validación de la entrada.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué condición es verdadera solo cuando `x` está entre 1 y 10, incluidos ambos?'
    options:
      - id: 'a'
        text: '`x >= 1 && x <= 10`'
      - id: 'b'
        text: '`x >= 1 || x <= 10`'
      - id: 'c'
        text: '`x > 1 && x < 10`'
      - id: 'd'
        text: '`x == 1 && x == 10`'
    correctOptionId: 'a'
    explanation: >-
      Las dos comparaciones deben cumplirse a la vez, por eso `&&`. Con `||`
      cualquier número la cumple, y con `>` y `<` se excluyen el 1 y el 10.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'En `a && b`, si `a` es falso, `b` no llega a evaluarse.'
    correctAnswer: true
    explanation: >-
      `&&` y `||` evalúan de izquierda a derecha y se detienen cuando el
      resultado ya está decidido.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué muestra este programa?'
    # check: output "Aprobado"
    code: |-
      #include <iostream>

      int main() {
          const int nota{9};

          if (nota >= 6) {
              std::cout << "Aprobado\n";
          } else if (nota >= 9) {
              std::cout << "Excelente\n";
          } else {
              std::cout << "Desaprobado\n";
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`Excelente`'
      - id: 'b'
        text: '`Aprobado` y `Excelente`'
      - id: 'c'
        text: '`Aprobado`'
      - id: 'd'
        text: '`Desaprobado`'
    correctOptionId: 'c'
    explanation: >-
      Solo se ejecuta la primera rama cuya condición es verdadera. Para que
      `Excelente` sea alcanzable, `nota >= 9` debe preguntarse antes.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra este programa?'
    # check: output "par"
    code: |-
      #include <iostream>

      int main() {
          const int n{8};

          std::cout << (n % 2 == 0 ? "par" : "impar") << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`impar`'
      - id: 'b'
        text: '`par`'
      - id: 'c'
        text: '`1`'
      - id: 'd'
        text: '`0`'
    correctOptionId: 'b'
    explanation: >-
      El operador condicional `condición ? a : b` da `a` si la condición es
      verdadera. El resto de 8 entre 2 es 0.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    # check: output "medio"
    code: |-
      #include <iostream>

      int main() {
          const int opcion{2};

          switch (opcion) {
              case 1:
                  std::cout << "uno\n";
                  break;
              case 2:
              case 3:
                  std::cout << "medio\n";
                  break;
              default:
                  std::cout << "otro\n";
                  break;
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Nada: `case 2` no tiene instrucciones propias.'
      - id: 'b'
        text: 'Solo `otro`.'
      - id: 'c'
        text: '`medio` y después `otro`.'
      - id: 'd'
        text: 'Solo `medio`.'
    correctOptionId: 'd'
    explanation: >-
      Dos etiquetas seguidas, como `case 2` y `case 3`, comparten el mismo
      código, y el `break` sale del `switch` antes de llegar a `default`.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Un `do while` ejecuta su cuerpo al menos una vez, aunque la condición sea falsa desde el principio.'
    correctAnswer: true
    explanation: >-
      `do while` comprueba la condición al final de cada vuelta. `while`, en
      cambio, la comprueba antes.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra este programa?'
    # check: output "4"
    code: |-
      #include <iostream>

      int main() {
          int n{1};
          int vueltas{0};

          while (n < 10) {
              n *= 2;
              ++vueltas;
          }
          std::cout << vueltas << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`3`'
      - id: 'b'
        text: '`4`'
      - id: 'c'
        text: '`5`'
      - id: 'd'
        text: '`16`'
    correctOptionId: 'b'
    explanation: >-
      `n` pasa por 2, 4, 8 y 16: son cuatro vueltas. Con `n` igual a 16 la
      condición es falsa. El valor mostrado es `vueltas`, no `n`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra este programa?'
    # check: output "1 2 4 5 "
    code: |-
      #include <iostream>

      int main() {
          for (int i{1}; i <= 8; ++i) {
              if (i == 3) {
                  continue;
              }
              if (i == 6) {
                  break;
              }
              std::cout << i << ' ';
          }
          std::cout << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`1 2`'
      - id: 'b'
        text: '`1 2 4 5 7 8`'
      - id: 'c'
        text: '`1 2 4 5`'
      - id: 'd'
        text: '`1 2 3 4 5`'
    correctOptionId: 'c'
    explanation: >-
      `continue` salta solo la vuelta del 3 y `break` termina el bucle al
      llegar al 6.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'La variable `i` declarada en `for (int i{0}; i < 3; ++i)` se puede usar después del bucle.'
    correctAnswer: false
    explanation: >-
      `i` solo existe dentro del bucle: ese es su ámbito. Para usarla después
      habría que declararla antes del `for`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'El usuario escribe `4 6 basta 8`. ¿Qué muestra el programa?'
    # check: output "10"
    # check-stdin: "4 6 basta 8\n"
    code: |-
      #include <iostream>

      int main() {
          int suma{0};
          int valor{};

          while (std::cin >> valor) {
              suma += valor;
          }
          std::cout << suma << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`18`'
      - id: 'b'
        text: '`0`'
      - id: 'c'
        text: '`8`'
      - id: 'd'
        text: '`10`'
    correctOptionId: 'd'
    explanation: >-
      `std::cin >> valor` es falsa cuando no puede leer un número, así que el
      bucle termina en `basta` y el 8 que viene después no se lee.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'Este programa no compila con las advertencias tratadas como errores. ¿Cuál es el problema de fondo?'
    # check: error "parentheses"
    code: |-
      #include <iostream>

      int main() {
          int estado{5};

          if (estado = 0) {
              std::cout << "apagado\n";
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Se escribió `=` (asignación) donde se quería `==` (comparación).'
      - id: 'b'
        text: 'Falta un `else` después del `if`.'
      - id: 'c'
        text: 'Un `int` no se puede usar dentro de un `if`.'
      - id: 'd'
        text: '`estado` debería ser `const`.'
    correctOptionId: 'a'
    explanation: >-
      `estado = 0` asigna 0 y usa ese valor como condición, que resulta falsa.
      El compilador lo avisa porque casi siempre es un error.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿Cuántos asteriscos muestra `for (int i{0}; i < 5; ++i)` con un `std::cout` de un asterisco como cuerpo?'
    options:
      - id: 'a'
        text: '4'
      - id: 'b'
        text: '5'
      - id: 'c'
        text: '6'
      - id: 'd'
        text: 'Infinitos'
    correctOptionId: 'b'
    explanation: >-
      `i` toma los valores 0, 1, 2, 3 y 4: cinco vueltas. Con `i <= 5` serían
      seis; es el error de equivocarse por uno.
---
