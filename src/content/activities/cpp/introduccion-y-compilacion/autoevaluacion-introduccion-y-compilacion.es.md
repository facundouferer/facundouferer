---
course: 'cpp'
lesson: 'introduccion-y-compilacion'
slug: 'autoevaluacion-introduccion-y-compilacion'
title: 'Autoevaluación: Introducción y compilación'
description: 'Doce preguntas sobre qué hace un compilador, cómo compilar con advertencias, las partes de un programa mínimo, la salida y los errores más comunes.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 12
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'C++ es un lenguaje compilado. ¿Qué significa?'
    options:
      - id: 'a'
        text: 'Que el programa se traduce línea por línea mientras se ejecuta.'
      - id: 'b'
        text: 'Que un compilador traduce todo el programa a instrucciones de máquina antes de ejecutarlo.'
      - id: 'c'
        text: 'Que el editor de texto convierte el archivo en ejecutable al guardarlo.'
      - id: 'd'
        text: 'Que los tipos de datos se revisan solo cuando el programa ya está en marcha.'
    correctOptionId: 'b'
    explanation: >-
      El compilador traduce el programa completo y revisa la coherencia de los
      tipos antes de que se ejecute. El editor solo sirve para escribir el
      texto.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué hacen las opciones `-Wall -Wextra -Wpedantic` al compilar?'
    options:
      - id: 'a'
        text: 'Eligen el estándar C++20.'
      - id: 'b'
        text: 'Ponen el nombre al archivo ejecutable.'
      - id: 'c'
        text: 'Activan advertencias sobre código sospechoso o no estándar.'
      - id: 'd'
        text: 'Corrigen automáticamente los errores del código.'
    correctOptionId: 'c'
    explanation: >-
      Activan advertencias, que no corrigen nada: señalan posibles problemas.
      El estándar se elige con `-std=c++20` y el nombre del ejecutable con `-o`.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'Una advertencia del compilador impide que se genere el ejecutable.'
    correctAnswer: false
    explanation: >-
      Una advertencia no impide generar el programa, pero casi siempre señala
      un problema real. Lo que impide generarlo es un error.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra este programa?'
    # check: output "2 + 3 = 5"
    code: |-
      #include <iostream>

      int main() {
          std::cout << "2 + 3 = " << 2 + 3 << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`2 + 3 = 5`'
      - id: 'b'
        text: '`5 = 5`'
      - id: 'c'
        text: '`2 + 3 = 2 + 3`'
      - id: 'd'
        text: '`2 + 3 = 23`'
    correctOptionId: 'a'
    explanation: >-
      Lo que está entre comillas se muestra tal cual, y `2 + 3` sin comillas se
      calcula antes de mostrarse.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Dónde empieza la ejecución de un programa en C++?'
    options:
      - id: 'a'
        text: 'En la primera línea del archivo, sea cual sea.'
      - id: 'b'
        text: 'En la línea `#include <iostream>`.'
      - id: 'c'
        text: 'En el primer comentario.'
      - id: 'd'
        text: 'En la función `main`.'
    correctOptionId: 'd'
    explanation: >-
      `int main()` es la función principal: la ejecución empieza ahí. El
      `#include` solo incorpora herramientas de la biblioteca estándar.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'Este programa no compila. ¿Por qué?'
    # check: error "cout"
    code: |-
      #include <iostream>

      int main() {
          cout << "Hola" << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Porque falta escribir `std::` antes de `cout`.'
      - id: 'b'
        text: 'Porque el texto debe ir entre comillas simples.'
      - id: 'c'
        text: 'Porque `main` no puede mostrar texto.'
      - id: 'd'
        text: 'Porque falta `using namespace main;`.'
    correctOptionId: 'a'
    explanation: >-
      `cout` vive en el espacio de nombres `std`, así que sin `std::` el
      compilador informa que el nombre no está declarado.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'El curso evita `using namespace std;` porque trae muchos nombres de golpe, que pueden chocar con los tuyos.'
    correctAnswer: true
    explanation: >-
      Además, quien lee deja de saber de dónde viene cada nombre. Escribir
      `std::cout` es corto y sin ambigüedades.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué muestra este programa?'
    # check: output "Uno Dos\nTres"
    code: |-
      #include <iostream>

      int main() {
          std::cout << "Uno " << "Dos" << '\n';
          // std::cout << "Cero" << '\n';
          std::cout << "Tres" << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`Uno Dos`, `Cero` y `Tres`, en tres líneas.'
      - id: 'b'
        text: '`Uno Dos Tres`, en una sola línea.'
      - id: 'c'
        text: '`Uno Dos` en una línea y `Tres` en otra.'
      - id: 'd'
        text: '`Uno`, `Dos` y `Tres`, en tres líneas.'
    correctOptionId: 'c'
    explanation: >-
      La línea que empieza con `//` es un comentario y el compilador la ignora.
      Solo `'\n'` produce saltos de línea, no cada `<<`.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Este programa no compila. ¿Cuál es el error?'
    # check: error "return"
    code: |-
      #include <iostream>

      int main() {
          std::cout << "Listo" << '\n'
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: 'Sobran las llaves de `main`.'
      - id: 'b'
        text: 'Falta `;` al final de la línea del `std::cout`.'
      - id: 'c'
        text: '`return 0;` debe ir antes del `std::cout`.'
      - id: 'd'
        text: '`#include <iostream>` necesita un `;` al final.'
    correctOptionId: 'b'
    explanation: >-
      Cada instrucción termina en `;`. El compilador suele señalar la línea
      siguiente, por eso conviene mirar también la anterior. `#include` no
      lleva `;`.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Si la compilación falla, ejecutar el programa puede abrir la versión vieja, porque no se generó un ejecutable nuevo.'
    correctAnswer: true
    explanation: >-
      Es un error común: el ejecutable anterior sigue en la carpeta. Conviene
      corregir el primer error y volver a compilar antes de ejecutar.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Cuál de estos comandos compila `hola.cpp` con C++20, activa advertencias y crea un ejecutable llamado `hola`?'
    options:
      - id: 'a'
        text: '`g++ -std=c++20 -Wall -Wextra -Wpedantic hola -o hola.cpp`'
      - id: 'b'
        text: '`g++ -std=c++20 hola.cpp -Wall -Wextra -Wpedantic`'
      - id: 'c'
        text: '`./hola.cpp -std=c++20 -Wall -Wextra -Wpedantic`'
      - id: 'd'
        text: '`g++ -std=c++20 -Wall -Wextra -Wpedantic hola.cpp -o hola`'
    correctOptionId: 'd'
    explanation: >-
      El archivo fuente es `hola.cpp` y `-o hola` da nombre al ejecutable. Sin
      `-o`, el ejecutable no se llama `hola`. Después se ejecuta con `./hola`.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿Qué compilador incluyen las herramientas de línea de comandos de Apple en macOS?'
    options:
      - id: 'a'
        text: 'MSVC'
      - id: 'b'
        text: 'Clang'
      - id: 'c'
        text: 'MSYS2'
      - id: 'd'
        text: 'Visual Studio'
    correctOptionId: 'b'
    explanation: >-
      `xcode-select --install` instala esas herramientas, que incluyen Clang y
      su comando `clang++`. MSVC es el compilador de Visual Studio.
---
