---
course: 'cpp'
lesson: 'variables-tipos-y-entrada'
slug: 'autoevaluacion-variables-tipos-y-entrada'
title: 'Autoevaluación: Variables, tipos y entrada'
description: 'Doce preguntas sobre tipos, inicialización con llaves, const y auto, división entera, static_cast y lectura con std::cin y std::getline.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 15
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué tipo conviene para guardar un precio con decimales, como `3.5`?'
    options:
      - id: 'a'
        text: '`int`'
      - id: 'b'
        text: '`char`'
      - id: 'c'
        text: '`double`'
      - id: 'd'
        text: '`bool`'
    correctOptionId: 'c'
    explanation: >-
      `double` guarda números con decimales. `int` solo admite enteros, `char`
      un carácter y `bool` verdadero o falso.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    # check: output "A 1"
    code: |-
      #include <iostream>

      int main() {
          char letra{'A'};
          bool activo{true};

          std::cout << letra << ' ' << activo << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`A 1`'
      - id: 'b'
        text: '`A true`'
      - id: 'c'
        text: '`65 1`'
      - id: 'd'
        text: '`letra activo`'
    correctOptionId: 'a'
    explanation: >-
      Un `char` se muestra como carácter y, por defecto, un `bool` se muestra
      como `1` o `0`, no como `true` o `false`.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué pasa al compilar este programa?'
    # check: error "3.9"
    code: |-
      int main() {
          int total{3.9};
          return total;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Compila y `total` vale 3.'
      - id: 'b'
        text: 'No compila: las llaves rechazan la conversión que perdería los decimales.'
      - id: 'c'
        text: 'Compila y `total` vale 4, porque se redondea.'
      - id: 'd'
        text: 'Compila y `total` pasa a ser de tipo `double`.'
    correctOptionId: 'b'
    explanation: >-
      La inicialización con llaves rechaza las conversiones que pierden
      información. Con `int total = 3.9;` se recortaría a 3 en silencio.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'La declaración `int contador{};` deja `contador` con el valor `0`.'
    correctAnswer: true
    explanation: >-
      Las llaves vacías dan un valor inicial conocido. Sin ninguna
      inicialización, una variable local `int` tendría un valor indeterminado.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Este programa no compila. ¿Por qué?'
    # check: error "limite"
    code: |-
      int main() {
          const int limite{10};
          limite = 20;
          return limite;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Porque `limite` debe inicializarse con `=`.'
      - id: 'b'
        text: 'Porque `return` no puede devolver una constante.'
      - id: 'c'
        text: 'Porque una variable `int` no admite el valor 20.'
      - id: 'd'
        text: 'Porque `limite` es `const` y no se puede modificar.'
    correctOptionId: 'd'
    explanation: >-
      `const` declara un valor que no cambiará. Intentar asignarle otro es un
      error de compilación.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Una variable declarada con `auto` puede cambiar de tipo cuando se le asigna otro valor.'
    correctAnswer: false
    explanation: >-
      `auto` solo pide al compilador que deduzca el tipo a partir del valor
      inicial. Después, el tipo sigue siendo fijo.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra este programa?'
    # check: output "3\n2"
    code: |-
      #include <iostream>

      int main() {
          const int caramelos{14};
          const int chicos{4};

          std::cout << caramelos / chicos << '\n';
          std::cout << caramelos % chicos << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`3.5` y `2`'
      - id: 'b'
        text: '`4` y `2`'
      - id: 'c'
        text: '`3` y `2`'
      - id: 'd'
        text: '`3` y `0.5`'
    correctOptionId: 'c'
    explanation: >-
      Entre dos enteros la división es entera: 14 / 4 da 3, sin redondear.
      `%` da el resto, que es 2.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra este programa?'
    # check: output "4.5"
    code: |-
      #include <iostream>

      int main() {
          const int suma{9};
          const int cantidad{2};

          std::cout << static_cast<double>(suma) / cantidad << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`4`'
      - id: 'b'
        text: '`5`'
      - id: 'c'
        text: '`4.0`'
      - id: 'd'
        text: '`4.5`'
    correctOptionId: 'd'
    explanation: >-
      `static_cast<double>` convierte `suma` antes de dividir, así que la
      división ya no es entera.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'El usuario escribe `Ana Torres` y pulsa Enter. ¿Qué muestra el programa?'
    # check: output "Ana"
    # check-stdin: "Ana Torres\n"
    code: |-
      #include <iostream>
      #include <string>

      int main() {
          std::string nombre{};
          std::cin >> nombre;
          std::cout << nombre << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`Ana`'
      - id: 'b'
        text: '`Ana Torres`'
      - id: 'c'
        text: '`Torres`'
      - id: 'd'
        text: 'Una línea vacía.'
    correctOptionId: 'a'
    explanation: >-
      `>>` se detiene en los espacios, así que solo toma la primera palabra.
      Para leer la línea completa se usa `std::getline`.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Con la entrada `25`, Enter y luego `Lima`, este programa muestra una ciudad vacía. ¿Cómo se corrige?'
    # check: prints " (25)"
    # check-stdin: "25\nLima\n"
    code: |-
      #include <iostream>
      #include <string>

      int main() {
          int edad{};
          std::string ciudad{};
          std::cin >> edad;
          std::getline(std::cin, ciudad);
          std::cout << ciudad << " (" << edad << ")\n";
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Declarando `edad` como `std::string`.'
      - id: 'b'
        text: 'Usando `std::getline(std::cin >> std::ws, ciudad);`.'
      - id: 'c'
        text: 'Declarando `ciudad` con `auto`.'
      - id: 'd'
        text: 'Mostrando `ciudad` después de `edad`.'
    correctOptionId: 'b'
    explanation: >-
      Después de `>>` queda pendiente el salto de línea y `getline` lee una
      línea vacía. `std::ws` salta esos espacios en blanco antes de leer.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Si un `int` supera su valor máximo, C++ garantiza que vuelve a empezar desde el mínimo.'
    correctAnswer: false
    explanation: >-
      Superar el máximo de un `int` es comportamiento indefinido: el estándar
      no garantiza nada. Para números muy grandes existe `long long`.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿Qué muestra este programa?'
    # check: output "17"
    code: |-
      #include <iostream>

      int main() {
          int puntos{10};
          puntos += 5;
          puntos *= 2;
          puntos /= 4;
          ++puntos;
          puntos += 9;

          std::cout << puntos << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`16`'
      - id: 'b'
        text: '`18`'
      - id: 'c'
        text: '`17`'
      - id: 'd'
        text: '`17.5`'
    correctOptionId: 'c'
    explanation: >-
      Paso a paso: 15, 30, 7 (división entera de 30 entre 4), 8 con `++` y 17
      al sumar 9.
---
