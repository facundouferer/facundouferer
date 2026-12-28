---
course: 'cpp'
lesson: 'excepciones-y-archivos'
slug: 'autoevaluacion-excepciones-y-archivos'
title: 'Autoevaluación: Excepciones y archivos'
description: 'Doce preguntas sobre throw, try y catch, excepciones estándar y propias, desenrollado de la pila, y lectura y escritura de archivos.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 18
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué ocurre al ejecutarse un `throw`?'
    options:
      - id: 'a'
        text: 'Se muestra un mensaje y la función continúa en la línea siguiente.'
      - id: 'b'
        text: 'Se abandona el flujo normal y se salta al primer `catch` compatible.'
      - id: 'c'
        text: 'La función devuelve cero.'
      - id: 'd'
        text: 'El programa termina siempre, aunque haya un `catch`.'
    correctOptionId: 'b'
    explanation: >-
      El `catch` puede estar en la misma función o en alguna que la llamó. El
      programa termina solo si nadie captura.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    # check: output "A\nC\nD"
    code: |-
      #include <iostream>
      #include <stdexcept>

      int main() {
          try {
              std::cout << "A\n";
              throw std::runtime_error{"fallo"};
              std::cout << "B\n";
          } catch (const std::runtime_error&) {
              std::cout << "C\n";
          }
          std::cout << "D\n";
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`A`, `B`, `C` y `D`'
      - id: 'b'
        text: '`A` y `C`'
      - id: 'c'
        text: '`A`, `C` y `D`'
      - id: 'd'
        text: '`C` y `D`'
    correctOptionId: 'c'
    explanation: >-
      `throw` salta al `catch`, así que `B` no se muestra. Después de manejar el
      error, el programa sigue tras el bloque `try`/`catch`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué muestra este programa?'
    # check: output "cierra captura"
    code: |-
      #include <iostream>
      #include <stdexcept>

      struct Registro {
          ~Registro() { std::cout << "cierra "; }
      };

      void fallar() {
          const Registro registro{};
          throw std::runtime_error{"x"};
      }

      int main() {
          try {
              fallar();
          } catch (const std::exception&) {
              std::cout << "captura\n";
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`captura cierra`'
      - id: 'b'
        text: '`captura`, porque el destructor no llega a ejecutarse.'
      - id: 'c'
        text: '`cierra`, porque el `catch` no atrapa un `runtime_error`.'
      - id: 'd'
        text: '`cierra captura`'
    correctOptionId: 'd'
    explanation: >-
      Antes de entrar al `catch` se destruyen los objetos locales de los
      bloques que se abandonan. `runtime_error` deriva de `std::exception`.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'Conviene capturar las excepciones por referencia constante.'
    correctAnswer: true
    explanation: >-
      Capturar por valor copia la excepción y puede recortarla si es de un tipo
      derivado.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    # check: output "rango"
    code: |-
      #include <iostream>
      #include <stdexcept>
      #include <vector>

      int main() {
          const std::vector<int> v{1, 2};
          try {
              std::cout << v.at(2) << '\n';
          } catch (const std::out_of_range&) {
              std::cout << "rango\n";
          } catch (const std::exception&) {
              std::cout << "otro\n";
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`rango`'
      - id: 'b'
        text: '`otro`'
      - id: 'c'
        text: '`rango` y `otro`'
      - id: 'd'
        text: '`2`'
    correctOptionId: 'a'
    explanation: >-
      El índice 2 no existe, así que `at` lanza `std::out_of_range`. Solo se
      ejecuta el primer `catch` compatible.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Los `catch` deben ordenarse del más general al más específico.'
    correctAnswer: false
    explanation: >-
      Es al revés. Si `std::exception` va primero, atrapa también los tipos
      derivados y los `catch` específicos no se alcanzan.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra este programa?'
    # check: output "faltan 30"
    code: |-
      #include <iostream>
      #include <stdexcept>
      #include <string>

      class Faltante : public std::runtime_error {
      public:
          explicit Faltante(int n)
              : std::runtime_error{"faltan " + std::to_string(n)} {}
      };

      int main() {
          try {
              throw Faltante{30};
          } catch (const std::runtime_error& error) {
              std::cout << error.what() << '\n';
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`30`'
      - id: 'b'
        text: '`Faltante`'
      - id: 'c'
        text: '`faltan 30`'
      - id: 'd'
        text: 'Nada: un `catch` de `runtime_error` no captura un `Faltante`.'
    correctOptionId: 'c'
    explanation: >-
      `Faltante` es un `std::runtime_error` por herencia, y `what()` devuelve el
      texto que recibió la base.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Cuándo se cierra un archivo abierto con `std::ofstream salida{ruta};`?'
    options:
      - id: 'a'
        text: 'Solo al terminar el programa.'
      - id: 'b'
        text: 'Cuando se destruye `salida`, por ejemplo al salir de su bloque.'
      - id: 'c'
        text: 'Nunca, salvo que se llame a `delete`.'
      - id: 'd'
        text: 'Después de cada `<<`.'
    correctOptionId: 'b'
    explanation: >-
      Los flujos de archivo aplican RAII: su destructor cierra el archivo.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué muestra este programa?'
    # check: output "dos"
    code: |-
      #include <fstream>
      #include <iostream>
      #include <string>

      int main() {
          {
              std::ofstream salida{"nota.txt"};
              salida << "uno\n";
          }
          {
              std::ofstream salida{"nota.txt"};
              salida << "dos\n";
          }
          std::ifstream entrada{"nota.txt"};
          std::string linea{};
          while (std::getline(entrada, linea)) {
              std::cout << linea << '\n';
          }
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`uno` y `dos`'
      - id: 'b'
        text: '`uno`'
      - id: 'c'
        text: '`dos`'
      - id: 'd'
        text: 'Nada.'
    correctOptionId: 'c'
    explanation: >-
      Abrir un `ofstream` borra el contenido anterior. Para añadir al final se
      usa `std::ios::app`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué muestra este programa si `falta.txt` no existe?'
    # check: output "no se pudo abrir"
    code: |-
      #include <fstream>
      #include <iostream>

      int main() {
          std::ifstream entrada{"falta.txt"};
          if (!entrada) {
              std::cout << "no se pudo abrir\n";
              return 0;
          }
          std::cout << "abierto\n";
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`no se pudo abrir`'
      - id: 'b'
        text: '`abierto`'
      - id: 'c'
        text: 'Nada: se lanza una excepción automáticamente.'
      - id: 'd'
        text: 'Nada: `ifstream` crea el archivo y termina.'
    correctOptionId: 'a'
    explanation: >-
      El flujo queda en estado de error y es falso en un `if`. No lanza nada
      por sí solo, por eso hay que comprobar la apertura.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Un destructor no debe lanzar excepciones.'
    correctAnswer: true
    explanation: >-
      Los destructores se ejecutan también durante el desenrollado de la pila,
      y deben limitarse a liberar sin lanzar.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿Qué ocurre si una función marcada `noexcept` deja escapar una excepción?'
    options:
      - id: 'a'
        text: 'La excepción se ignora y el programa continúa.'
      - id: 'b'
        text: 'El programa termina.'
      - id: 'c'
        text: 'La captura el primer `catch` de quien la llamó.'
      - id: 'd'
        text: 'La función devuelve un valor por defecto.'
    correctOptionId: 'b'
    explanation: >-
      `noexcept` es una promesa. Si se incumple, el programa termina en lugar de
      propagar la excepción.
---
