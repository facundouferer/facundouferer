---
course: 'c'
lesson: 'listas-circulares-y-dobles'
slug: 'autoevaluacion-listas-circulares-y-dobles'
title: 'Autoevaluación: Listas circulares y dobles'
description: 'Quince preguntas sobre recorrido de un anillo, turnos, centinela, inserción y eliminación en listas dobles, y costos.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 18
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué contiene el campo `siguiente` del último nodo de una lista circular?'
    options:
      - id: 'a'
        text: '`NULL`'
      - id: 'b'
        text: 'La dirección del primer nodo'
      - id: 'c'
        text: 'La dirección del mismo nodo, siempre'
      - id: 'd'
        text: 'La cantidad de nodos'
    correctOptionId: 'b'
    explanation: >-
      El último apunta al primero. Solo se apunta a sí mismo cuando es el único
      nodo.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Por qué conviene guardar un puntero al último nodo y no al primero?'
    options:
      - id: 'a'
        text: 'Porque el último ocupa menos memoria'
      - id: 'b'
        text: 'Porque así la lista nunca está vacía'
      - id: 'c'
        text: 'Porque desde el último se llega al primero con un paso y se tienen los dos extremos'
      - id: 'd'
        text: 'Porque el primero cambia de dirección'
    correctOptionId: 'c'
    explanation: >-
      El primero es `ultimo->siguiente`. Con un solo puntero, insertar en
      cualquiera de los extremos es O(1).
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué problema tiene este recorrido de una lista circular con tres nodos?'
    code: |-
      const Nodo *actual = ultimo->siguiente;
      while (actual != NULL) {
          printf("%d ", actual->dato);
          actual = actual->siguiente;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'No termina nunca'
      - id: 'b'
        text: 'No muestra ningún nodo'
      - id: 'c'
        text: 'Saltea el último nodo'
      - id: 'd'
        text: 'No compila'
    correctOptionId: 'a'
    explanation: >-
      En un anillo ningún nodo tiene `NULL` como siguiente. Hay que detenerse al
      volver al punto de partida.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Cuántas veces se ejecuta el cuerpo de este ciclo?'
    code: |-
      const Nodo *primero = ultimo->siguiente;
      const Nodo *actual = primero;
      while (actual != primero) {
          actual = actual->siguiente;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Una vez por nodo'
      - id: 'b'
        text: 'Una vez menos que la cantidad de nodos'
      - id: 'c'
        text: 'Infinitas veces'
      - id: 'd'
        text: 'Ninguna'
    correctOptionId: 'd'
    explanation: >-
      Al empezar, `actual` ya es igual a `primero`. Por eso se usa `do-while`,
      que comprueba la condición después del primer paso.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'En una lista circular simple, girar la ronda con `ultimo = ultimo->siguiente` copia todos los datos una posición.'
    correctAnswer: false
    explanation: >-
      No mueve ningún dato. Cambia desde dónde se mira la ronda y cuesta un
      paso.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra este programa?'
    code: |-
      #include <stdio.h>

      typedef struct Nodo {
          int dato;
          struct Nodo *siguiente;
      } Nodo;

      int main(void) {
          Nodo c = {3, NULL};
          Nodo b = {2, &c};
          Nodo a = {1, &b};
          c.siguiente = &a;

          Nodo *p = &b;
          for (int i = 0; i < 4; i++) {
              printf("%d ", p->dato);
              p = p->siguiente;
          }
          return 0;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '1 2 3 1'
      - id: 'b'
        text: '2 3 1 2'
      - id: 'c'
        text: '2 3'
      - id: 'd'
        text: '2 3 1 3'
    correctOptionId: 'b'
    explanation: >-
      Empieza en el 2 y da una vuelta completa: 2, 3, 1 y otra vez 2.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'Cinco personas en ronda, numeradas del 1 al 5. Se cuenta de a 2 y sale la persona en la que cae la cuenta. ¿Quién queda?'
    options:
      - id: 'a'
        text: 'La 1'
      - id: 'b'
        text: 'La 2'
      - id: 'c'
        text: 'La 5'
      - id: 'd'
        text: 'La 3'
    correctOptionId: 'd'
    explanation: >-
      Salen 2, 4, 1 y 5, en ese orden. Queda la 3.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Al quitar el único nodo de una lista circular simple, ¿qué hay que hacer además de liberarlo?'
    options:
      - id: 'a'
        text: 'Poner el puntero al último en `NULL`'
      - id: 'b'
        text: 'Apuntar su siguiente a sí mismo'
      - id: 'c'
        text: 'Nada'
      - id: 'd'
        text: 'Girar la ronda'
    correctOptionId: 'a'
    explanation: >-
      Si no, el puntero queda señalando memoria liberada.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué es un nodo centinela?'
    options:
      - id: 'a'
        text: 'El nodo que guarda el mayor dato'
      - id: 'b'
        text: 'El último nodo insertado'
      - id: 'c'
        text: 'Un nodo sin datos que elimina los casos especiales'
      - id: 'd'
        text: 'Un nodo que se libera primero'
    correctOptionId: 'c'
    explanation: >-
      Con el centinela, todo nodo tiene siempre un anterior y un siguiente,
      incluso en la lista vacía.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'En una lista doble con centinela, ¿cómo se reconoce la lista vacía?'
    options:
      - id: 'a'
        text: 'El centinela vale `NULL`'
      - id: 'b'
        text: 'El centinela se apunta a sí mismo en los dos sentidos'
      - id: 'c'
        text: 'El dato del centinela es 0'
      - id: 'd'
        text: 'No se puede reconocer'
    correctOptionId: 'b'
    explanation: >-
      Su siguiente y su anterior son el propio centinela.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'Con esta función, ¿qué llamada inserta un nodo al final de la lista?'
    code: |-
      /* coloca nuevo justo después de donde */
      void enganchar(Nodo *donde, Nodo *nuevo);
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '`enganchar(&lista.centinela, nuevo)`'
      - id: 'b'
        text: '`enganchar(nuevo, &lista.centinela)`'
      - id: 'c'
        text: '`enganchar(lista.centinela.siguiente, nuevo)`'
      - id: 'd'
        text: '`enganchar(lista.centinela.anterior, nuevo)`'
    correctOptionId: 'd'
    explanation: >-
      El último nodo es el anterior del centinela, y hay que insertar después de
      él.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿Qué línea tiene que ejecutarse al final para no perder el resto de la lista?'
    code: |-
      nuevo->anterior = donde;
      nuevo->siguiente = donde->siguiente;
      donde->siguiente->anterior = nuevo;
      donde->siguiente = nuevo;
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '`donde->siguiente = nuevo;`'
      - id: 'b'
        text: '`nuevo->anterior = donde;`'
      - id: 'c'
        text: '`nuevo->siguiente = donde->siguiente;`'
      - id: 'd'
        text: 'El orden no importa'
    correctOptionId: 'a'
    explanation: >-
      Las líneas anteriores necesitan el valor viejo de `donde->siguiente`. Si
      se cambia antes, se pierde la referencia al nodo que seguía.
  - kind: 'true-false'
    id: 'q13'
    prompt: 'Quitar un nodo conocido de una lista doble cuesta O(1), porque no hace falta buscar el anterior.'
    correctAnswer: true
    explanation: >-
      El nodo guarda la dirección de sus dos vecinos: solo hay que unirlos.
  - kind: 'single-choice'
    id: 'q14'
    prompt: '¿Qué error tiene este código, que quita el nodo actual y avanza?'
    code: |-
      quitar(actual);              /* une a los vecinos y hace free */
      actual = actual->siguiente;
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Pierde el nodo anterior'
      - id: 'b'
        text: 'Lee un nodo ya liberado'
      - id: 'c'
        text: 'Quita dos nodos'
      - id: 'd'
        text: 'Ninguno'
    correctOptionId: 'b'
    explanation: >-
      Hay que guardar el siguiente en una variable antes de quitar el nodo.
  - kind: 'true-false'
    id: 'q15'
    prompt: 'Una lista circular doble permite acceder al elemento en la posición `i` en O(1).'
    correctAnswer: false
    explanation: >-
      En una lista enlazada hay que recorrer los nodos hasta llegar. El acceso
      directo es una ventaja de los arreglos.
---
