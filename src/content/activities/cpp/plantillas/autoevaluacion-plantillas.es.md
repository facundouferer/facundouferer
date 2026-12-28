---
course: 'cpp'
lesson: 'plantillas'
slug: 'autoevaluacion-plantillas'
title: 'Autoevaluación: Plantillas'
description: 'Doce preguntas sobre plantillas de función y de clase, deducción de tipos, parámetros que son valores, conceptos e instanciación.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué problema resuelven las plantillas?'
    options:
      - id: 'a'
        text: 'Escribir una vez un código que funciona con distintos tipos.'
      - id: 'b'
        text: 'Elegir durante la ejecución qué versión de una función virtual llamar.'
      - id: 'c'
        text: 'Liberar la memoria dinámica de forma automática.'
      - id: 'd'
        text: 'Separar las declaraciones en un `.cpp` para compilar más rápido.'
    correctOptionId: 'a'
    explanation: >-
      El tipo pasa a ser un parámetro. Elegir en ejecución es tarea de las
      funciones virtuales y liberar memoria, de RAII.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    # check: output "7 z"
    code: |-
      #include <iostream>

      template <typename T>
      const T& maximo(const T& a, const T& b) {
          return (a < b) ? b : a;
      }

      int main() {
          std::cout << maximo(7, 2) << ' ' << maximo('a', 'z') << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`2 a`'
      - id: 'b'
        text: '`7 a`'
      - id: 'c'
        text: '`7 z`'
      - id: 'd'
        text: '`2 z`'
    correctOptionId: 'c'
    explanation: >-
      El compilador deduce `T` como `int` en la primera llamada y como `char`
      en la segunda. En los dos casos devuelve el mayor.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'Este programa no compila. ¿Por qué?'
    # check: error "maximo"
    code: |-
      template <typename T>
      T maximo(T a, T b) {
          return (a < b) ? b : a;
      }

      int main() {
          return maximo(3, 4.5) > 0 ? 0 : 1;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`<` no se puede usar entre números.'
      - id: 'b'
        text: 'No se puede deducir `T`: un argumento es `int` y el otro `double`.'
      - id: 'c'
        text: 'Una plantilla no puede devolver un valor.'
      - id: 'd'
        text: '`T` solo puede ser un tipo definido por el usuario.'
    correctOptionId: 'b'
    explanation: >-
      Hay dos candidatos para `T`. Se resuelve indicando el tipo, como en
      `maximo<double>(3, 4.5)`.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'Este programa muestra `4.5`.'
    # check: prints "4.5"
    code: |-
      #include <iostream>

      template <typename T>
      T maximo(T a, T b) {
          return (a < b) ? b : a;
      }

      int main() {
          std::cout << maximo<double>(3, 4.5) << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    correctAnswer: true
    explanation: >-
      `<double>` fija `T`, así que el 3 se convierte a `double` y no hace falta
      deducir nada.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    # check: output "2 1"
    code: |-
      #include <iostream>
      #include <vector>

      template <typename T>
      class Pila {
      public:
          void apilar(T valor) { datos_.push_back(valor); }
          void desapilar() { datos_.pop_back(); }
          const T& cima() const { return datos_.back(); }

      private:
          std::vector<T> datos_{};
      };

      int main() {
          Pila<int> pila{};
          pila.apilar(1);
          pila.apilar(2);
          std::cout << pila.cima() << ' ';
          pila.desapilar();
          std::cout << pila.cima() << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`1 2`'
      - id: 'b'
        text: '`1 1`'
      - id: 'c'
        text: '`2 2`'
      - id: 'd'
        text: '`2 1`'
    correctOptionId: 'd'
    explanation: >-
      La cima es el último elemento apilado, 2. Al desapilar queda el 1.
  - kind: 'true-false'
    id: 'q6'
    prompt: 'Las plantillas suelen definirse completas en la cabecera, porque el compilador necesita ver la definición para generar cada versión.'
    correctAnswer: true
    explanation: >-
      Si la definición queda en otro `.cpp`, al usarla desde fuera aparece un
      error de enlace.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra este programa?'
    # check: output "4"
    code: |-
      #include <array>
      #include <cstddef>
      #include <iostream>

      template <std::size_t N>
      std::size_t tamano(const std::array<int, N>&) {
          return N;
      }

      int main() {
          const std::array<int, 4> a{9, 9};
          std::cout << tamano(a) << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`2`'
      - id: 'b'
        text: '`4`'
      - id: 'c'
        text: '`9`'
      - id: 'd'
        text: '`18`'
    correctOptionId: 'b'
    explanation: >-
      `N` es un parámetro de plantilla que es un valor: forma parte del tipo
      `std::array<int, 4>`, aunque solo se hayan escrito dos elementos.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Este programa no compila. ¿Cuál es la causa?'
    # check: error "es_par"
    code: |-
      #include <concepts>

      template <std::integral T>
      bool es_par(T n) {
          return n % 2 == 0;
      }

      int main() {
          return es_par(2.5) ? 0 : 1;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`double` no cumple el concepto `std::integral`.'
      - id: 'b'
        text: 'Un concepto no puede usarse en una función que devuelve `bool`.'
      - id: 'c'
        text: 'Hay que escribir siempre `es_par<double>`.'
      - id: 'd'
        text: 'Falta incluir `<vector>`.'
    correctOptionId: 'a'
    explanation: >-
      El concepto declara el requisito en la firma y el mensaje señala que el
      tipo no lo cumple, en lugar de fallar dentro del cuerpo.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'Una plantilla genera código aunque nunca se use con ningún tipo.'
    correctAnswer: false
    explanation: >-
      Por sí sola no genera código. Cada combinación de argumentos usada
      produce una instanciación.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Cuándo conviene la herencia con funciones virtuales en lugar de una plantilla?'
    options:
      - id: 'a'
        text: 'Cuando el tipo se conoce al compilar y el algoritmo es el mismo.'
      - id: 'b'
        text: 'Cuando hay que mezclar tipos distintos en una misma colección mientras el programa corre.'
      - id: 'c'
        text: 'Cuando el parámetro es un número conocido al compilar.'
      - id: 'd'
        text: 'Cuando se quiere que el compilador genere una versión por tipo.'
    correctOptionId: 'b'
    explanation: >-
      Las funciones virtuales eligen la versión durante la ejecución. Las otras
      opciones describen situaciones propias de las plantillas.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Qué significa `void mostrar(const auto& x)`?'
    options:
      - id: 'a'
        text: 'Que `x` puede cambiar de tipo durante la función.'
      - id: 'b'
        text: 'Que la función solo acepta números.'
      - id: 'c'
        text: 'Que es una forma abreviada de escribir una plantilla.'
      - id: 'd'
        text: 'Que `x` se copia antes de usarse.'
    correctOptionId: 'c'
    explanation: >-
      Cada tipo de argumento produce su propia instanciación. Dentro de cada
      una, el tipo de `x` es fijo y se recibe por referencia constante.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿Qué muestra este programa?'
    # check: output "10 abab"
    code: |-
      #include <concepts>
      #include <iostream>
      #include <string>

      template <typename T>
      concept Sumable = requires(T a, T b) {
          { a + b } -> std::convertible_to<T>;
      };

      template <Sumable T>
      T duplicar(const T& x) {
          return x + x;
      }

      int main() {
          std::cout << duplicar(5) << ' ' << duplicar(std::string{"ab"}) << '\n';
          return 0;
      }
    codeLanguage: 'cpp'
    options:
      - id: 'a'
        text: '`10 ab`'
      - id: 'b'
        text: '`55 abab`'
      - id: 'c'
        text: '`10 abab`'
      - id: 'd'
        text: '`25 abab`'
    correctOptionId: 'c'
    explanation: >-
      Los dos tipos permiten `a + b`: con `int` suma (10) y con `std::string`
      concatena (`abab`).
---
