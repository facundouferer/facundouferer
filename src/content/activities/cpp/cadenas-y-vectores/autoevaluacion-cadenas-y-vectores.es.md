---
course: 'cpp'
lesson: 'cadenas-y-vectores'
slug: 'autoevaluacion-cadenas-y-vectores'
title: 'Autoevaluación: Cadenas y vectores'
description: 'Doce preguntas sobre std::string, std::vector, la diferencia entre [] y at, el for basado en rango y el paso de colecciones.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué muestra este programa?'
    # check: output "8 s"
    code: |-
      #include <iostream>
      #include <string>

      int main() {
          std::string texto{"sol"};
          texto += " y mar";

          std::cout << texto.size() - 1 << ' ' << texto[0] << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`9 s`'
      - id: 'b'
        text: '`8 s`'
      - id: 'c'
        text: '`8 o`'
      - id: 'd'
        text: '`6 s`'
    correctOptionId: 'b'
    explanation: >-
      `+=` concatena y el resultado, `sol y mar`, tiene 9 caracteres contando
      los espacios; menos 1 da 8. Las posiciones empiezan en 0.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    # check: output "gra"
    code: |-
      #include <iostream>
      #include <string>

      int main() {
          const std::string palabra{"programa"};

          std::cout << palabra.substr(3, 3) << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`ogr`'
      - id: 'b'
        text: '`gr`'
      - id: 'c'
        text: '`gra`'
      - id: 'd'
        text: '`ram`'
    correctOptionId: 'c'
    explanation: >-
      `substr(inicio, cantidad)` copia 3 caracteres desde la posición 3. La
      segunda cifra es una cantidad, no la posición final.
  - kind: 'true-false'
    id: 'q3'
    prompt: '`find` devuelve `std::string::npos` cuando no encuentra el texto buscado.'
    correctAnswer: true
    explanation: >-
      Por eso se compara el resultado con `std::string::npos` antes de usar la
      posición.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra este programa?'
    # check: output "2 5"
    code: |-
      #include <iostream>
      #include <vector>

      int main() {
          const std::vector<int> a{5, 0};
          const std::vector<int> b(5, 0);

          std::cout << a.size() << ' ' << b.size() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`5 5`'
      - id: 'b'
        text: '`2 2`'
      - id: 'c'
        text: '`5 2`'
      - id: 'd'
        text: '`2 5`'
    correctOptionId: 'd'
    explanation: >-
      Con llaves, los valores son los elementos: 5 y 0. Con paréntesis, `(5, 0)`
      significa cinco elementos con valor 0.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    # check: output "1 9 3"
    code: |-
      #include <iostream>
      #include <vector>

      int main() {
          std::vector<int> v{1, 2};
          v.push_back(3);
          v.push_back(4);
          v.pop_back();
          v[1] = 9;

          std::cout << v.front() << ' ' << v.at(1) << ' ' << v.back() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`1 9 3`'
      - id: 'b'
        text: '`1 2 4`'
      - id: 'c'
        text: '`1 9 4`'
      - id: 'd'
        text: '`9 2 3`'
    correctOptionId: 'a'
    explanation: >-
      Se agregan 3 y 4, `pop_back` quita el 4 y `v[1] = 9` reemplaza el segundo
      elemento, porque los índices empiezan en 0.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Cuál es la diferencia entre `v[i]` y `v.at(i)`?'
    options:
      - id: 'a'
        text: '`v[i]` cuenta desde 1 y `v.at(i)` desde 0.'
      - id: 'b'
        text: '`at` comprueba que el índice exista; `[]` no comprueba nada.'
      - id: 'c'
        text: '`[]` agranda el vector si el índice no existe; `at` no.'
      - id: 'd'
        text: '`at` devuelve una copia del vector completo.'
    correctOptionId: 'b'
    explanation: >-
      Con un índice inválido, `at` detiene el programa con un error claro,
      mientras que `[]` tiene comportamiento indefinido. Ninguno agrega
      elementos.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Cuál es el problema de este programa?'
    # check: skip "undefined behavior"
    code: |-
      #include <iostream>
      #include <vector>

      int main() {
          const std::vector<int> v{7, 8, 9};

          for (std::size_t i{0}; i <= v.size(); ++i) {
              std::cout << v[i] << ' ';
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Un vector `const` no se puede leer con `[]`.'
      - id: 'b'
        text: 'El bucle omite el primer elemento.'
      - id: 'c'
        text: 'La última vuelta lee fuera del vector: el comportamiento es indefinido.'
      - id: 'd'
        text: 'No compila porque `i` no es de tipo `int`.'
    correctOptionId: 'c'
    explanation: >-
      El último índice válido es `size() - 1`, así que la condición debe ser
      `i < v.size()`. `std::size_t` es justamente el tipo de los índices.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra este programa?'
    # check: output "2 4 6"
    code: |-
      #include <iostream>
      #include <vector>

      int main() {
          std::vector<int> v{1, 2, 3};

          for (int& x : v) {
              x *= 2;
          }
          std::cout << v[0] << ' ' << v[1] << ' ' << v[2] << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`1 2 3`'
      - id: 'b'
        text: '`2 4 3`'
      - id: 'c'
        text: '`1 4 6`'
      - id: 'd'
        text: '`2 4 6`'
    correctOptionId: 'd'
    explanation: >-
      `int& x` es una referencia a cada elemento, así que el vector cambia. Con
      `int x` se modificaría una copia y se vería `1 2 3`.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'En `for (const auto& x : v)` cada elemento se copia antes de leerlo.'
    correctAnswer: false
    explanation: >-
      La referencia constante lee el elemento sin copiarlo y sin permitir
      modificarlo. La que copia es `for (int x : v)`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué muestra este programa si no llega ningún número por la entrada?'
    # check: output "Sin datos"
    code: |-
      #include <iostream>
      #include <vector>

      int main() {
          std::vector<int> valores{};
          int dato{};
          while (std::cin >> dato) {
              valores.push_back(dato);
          }

          if (valores.empty()) {
              std::cout << "Sin datos\n";
          } else {
              std::cout << valores.back() << '\n';
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`Sin datos`'
      - id: 'b'
        text: '`0`'
      - id: 'c'
        text: 'Una línea vacía.'
      - id: 'd'
        text: 'Nada: se queda en el bucle para siempre.'
    correctOptionId: 'a'
    explanation: >-
      La lectura falla enseguida, el vector queda vacío y `empty()` es
      verdadero. Comprobarlo evita llamar a `back` sobre un vector vacío.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Si `v` está vacío, `v.size() - 1` vale `-1`.'
    correctAnswer: false
    explanation: >-
      `size()` es un tipo sin signo, así que la resta no da un número negativo
      sino un número enorme. Conviene comprobar `empty()` antes.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'Una función recibe un `std::vector<std::string>` solo para mostrarlo. ¿Cómo conviene declarar el parámetro?'
    options:
      - id: 'a'
        text: '`std::vector<std::string> nombres`'
      - id: 'b'
        text: '`const std::vector<std::string>& nombres`'
      - id: 'c'
        text: '`std::vector<std::string>& nombres`'
      - id: 'd'
        text: '`std::string nombres`'
    correctOptionId: 'b'
    explanation: >-
      La referencia constante evita copiar toda la colección y garantiza que no
      se modifica.
---
