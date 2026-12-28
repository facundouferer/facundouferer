---
course: 'cpp'
lesson: 'contenedores-y-algoritmos'
slug: 'autoevaluacion-contenedores-y-algoritmos'
title: 'Autoevaluación: Contenedores y algoritmos'
description: 'Doce preguntas sobre map, set y unordered_map, iteradores, lambdas, algoritmos como sort y accumulate, vistas y cómo elegir contenedor.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 18
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'Necesitas asociar nombres con puntajes y recorrerlos en orden alfabético. ¿Qué contenedor conviene?'
    options:
      - id: 'a'
        text: '`std::unordered_map`'
      - id: 'b'
        text: '`std::map`'
      - id: 'c'
        text: '`std::set`'
      - id: 'd'
        text: '`std::array`'
    correctOptionId: 'b'
    explanation: >-
      `std::map` guarda pares de clave y valor ordenados por clave.
      `unordered_map` no define un orden y `set` solo guarda valores únicos.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    # check: output "a2 b1"
    code: |-
      #include <iostream>
      #include <map>
      #include <string>
      #include <vector>

      int main() {
          const std::vector<std::string> votos{"b", "a", "a"};
          std::map<std::string, int> conteo{};
          for (const auto& voto : votos) {
              ++conteo[voto];
          }
          for (const auto& [opcion, total] : conteo) {
              std::cout << opcion << total << ' ';
          }
          std::cout << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`b1 a2`'
      - id: 'b'
        text: '`a1 b1`'
      - id: 'c'
        text: '`b1 a1 a1`'
      - id: 'd'
        text: '`a2 b1`'
    correctOptionId: 'd'
    explanation: >-
      `conteo[voto]` crea la clave con 0 si no existe y después se suma. El
      recorrido de un `map` sigue el orden de las claves, no el de llegada.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué muestra este programa?'
    # check: output "0 1"
    code: |-
      #include <iostream>
      #include <map>
      #include <string>

      int main() {
          std::map<std::string, int> stock{};
          std::cout << stock.contains("pan") << ' ';
          static_cast<void>(stock["pan"]);
          std::cout << stock.size() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`0 1`'
      - id: 'b'
        text: '`0 0`'
      - id: 'c'
        text: '`1 1`'
      - id: 'd'
        text: '`1 0`'
    correctOptionId: 'a'
    explanation: >-
      `contains` consulta sin insertar. En cambio, `stock["pan"]` crea la clave
      con valor 0, aunque solo se la mencione.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra este programa?'
    # check: output "3"
    code: |-
      #include <iostream>
      #include <set>
      #include <vector>

      int main() {
          const std::vector<int> v{4, 1, 4, 2, 1};
          const std::set<int> unicos(v.begin(), v.end());

          std::cout << unicos.size() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`5`'
      - id: 'b'
        text: '`2`'
      - id: 'c'
        text: '`3`'
      - id: 'd'
        text: '`4`'
    correctOptionId: 'c'
    explanation: >-
      Un `set` guarda valores únicos: quedan 1, 2 y 4.
  - kind: 'true-false'
    id: 'q5'
    prompt: '`end()` apunta al último elemento del contenedor.'
    correctAnswer: false
    explanation: >-
      `end()` señala la posición siguiente al último. Por eso no se puede
      desreferenciar y es lo que devuelve `std::find` cuando no encuentra.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra este programa?'
    # check: output "2"
    code: |-
      #include <algorithm>
      #include <iostream>
      #include <vector>

      int main() {
          const std::vector<int> v{3, 8, 12, 5};
          int minimo{6};
          const auto grande = [minimo](int n) { return n > minimo; };
          minimo = 0;

          std::cout << std::count_if(v.begin(), v.end(), grande) << '\n';
          static_cast<void>(minimo);
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`4`'
      - id: 'b'
        text: '`2`'
      - id: 'c'
        text: '`0`'
      - id: 'd'
        text: '`3`'
    correctOptionId: 'b'
    explanation: >-
      `[minimo]` captura una copia en el momento de crear la lambda, que vale 6.
      Cambiar la variable después no la afecta: solo 8 y 12 cumplen.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra este programa?'
    # check: output "9 4 1"
    code: |-
      #include <algorithm>
      #include <iostream>
      #include <vector>

      int main() {
          std::vector<int> v{4, 9, 1};
          std::ranges::sort(v, [](int a, int b) { return a > b; });

          for (const int n : v) {
              std::cout << n << ' ';
          }
          std::cout << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`1 4 9`'
      - id: 'b'
        text: '`4 9 1`'
      - id: 'c'
        text: '`9 1 4`'
      - id: 'd'
        text: '`9 4 1`'
    correctOptionId: 'd'
    explanation: >-
      El comparador dice que `a` va antes que `b` si es mayor, así que el orden
      es descendente.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'En `std::accumulate`, el tipo del valor inicial determina el tipo del resultado.'
    correctAnswer: true
    explanation: >-
      Por eso, para sumar decimales hay que partir de `0.0` y no de `0`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué muestra este programa?'
    # check: output "10 30 4"
    code: |-
      #include <iostream>
      #include <ranges>
      #include <vector>

      int main() {
          const std::vector<int> v{1, 2, 3, 4};
          auto vista = v
              | std::views::filter([](int n) { return n % 2 == 1; })
              | std::views::transform([](int n) { return n * 10; });

          for (const int n : vista) {
              std::cout << n << ' ';
          }
          std::cout << v.size() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`20 40 4`'
      - id: 'b'
        text: '`10 30 2`'
      - id: 'c'
        text: '`10 30 4`'
      - id: 'd'
        text: '`10 20 30 40 4`'
    correctOptionId: 'c'
    explanation: >-
      Se filtran los impares y se multiplican por 10. Las vistas no modifican
      ni reemplazan el vector original, que sigue teniendo 4 elementos.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'El comparador que se pasa a `sort` puede usar `<=` sin problemas.'
    correctAnswer: false
    explanation: >-
      `sort` exige un orden estricto: un elemento no puede ir antes que sí
      mismo. Se usa `<` o `>`.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Cuál es el riesgo de guardar un iterador de un `std::vector` y después agregarle elementos?'
    options:
      - id: 'a'
        text: 'El iterador puede quedar inválido.'
      - id: 'b'
        text: 'El iterador pasa a apuntar siempre al nuevo último elemento.'
      - id: 'c'
        text: 'El vector no permite agregar mientras exista el iterador.'
      - id: 'd'
        text: 'El vector se ordena solo.'
    correctOptionId: 'a'
    explanation: >-
      Al crecer, el vector puede reubicar sus elementos y el iterador queda
      señalando memoria que ya no vale.
  - kind: 'single-choice'
    id: 'q12'
    prompt: 'Sin un motivo especial, ¿con qué contenedor conviene empezar?'
    options:
      - id: 'a'
        text: '`std::map`'
      - id: 'b'
        text: '`std::vector`'
      - id: 'c'
        text: '`std::set`'
      - id: 'd'
        text: '`std::unordered_map`'
    correctOptionId: 'b'
    explanation: >-
      Sus elementos están contiguos y recorrerlo es muy rápido. Se cambia
      cuando el problema pide claves, unicidad u otro comportamiento.
---
