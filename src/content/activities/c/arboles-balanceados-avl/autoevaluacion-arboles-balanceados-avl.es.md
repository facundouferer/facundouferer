---
course: 'c'
lesson: 'arboles-balanceados-avl'
slug: 'autoevaluacion-arboles-balanceados-avl'
title: 'Autoevaluación: Árboles balanceados (AVL)'
description: 'Quince preguntas sobre altura, factor de balance, rotaciones, casos de desbalance, inserción y costos.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 18
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿De qué depende el costo de buscar en un árbol binario de búsqueda?'
    options:
      - id: 'a'
        text: 'De la cantidad de hojas'
      - id: 'b'
        text: 'De su altura'
      - id: 'c'
        text: 'Del valor de la raíz'
      - id: 'd'
        text: 'Del orden en que se recorre'
    correctOptionId: 'b'
    explanation: >-
      En cada paso se baja un nivel. En el peor caso se baja hasta el último.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'Se insertan 1, 2, 3, 4 y 5, en ese orden, en un árbol de búsqueda común. ¿Qué altura tiene? Un árbol con un solo nodo tiene altura 1.'
    options:
      - id: 'a'
        text: '2'
      - id: 'b'
        text: '3'
      - id: 'c'
        text: '4'
      - id: 'd'
        text: '5'
    correctOptionId: 'd'
    explanation: >-
      Cada valor va a la derecha del anterior y el árbol se convierte en una
      lista.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Cuál es el factor de balance del nodo 20? Se calcula como altura izquierda menos altura derecha.'
    code: |2-
          20
         /  \
        10   40
            /
           30
    codeLanguage: 'text'
    options:
      - id: 'a'
        text: '-1'
      - id: 'b'
        text: '1'
      - id: 'c'
        text: '0'
      - id: 'd'
        text: '-2'
    correctOptionId: 'a'
    explanation: >-
      El lado izquierdo tiene altura 1 y el derecho, 2.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué condición cumple un árbol AVL?'
    options:
      - id: 'a'
        text: 'Todos los niveles están completos'
      - id: 'b'
        text: 'La raíz es el valor del medio'
      - id: 'c'
        text: 'En todos los nodos el factor de balance es -1, 0 o 1'
      - id: 'd'
        text: 'No tiene hojas en el último nivel'
    correctOptionId: 'c'
    explanation: >-
      No hace falta que sea perfecto. Ningún nodo puede tener un lado más de un
      nivel más alto que el otro.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Una rotación cambia el orden en que aparecen los valores en el recorrido inorden.'
    correctAnswer: false
    explanation: >-
      Cambia la forma, no el orden. Por eso el resultado sigue siendo un árbol
      de búsqueda.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué valor queda en la raíz después de insertar 30, 20 y 10 en un AVL vacío?'
    options:
      - id: 'a'
        text: '20'
      - id: 'b'
        text: '30'
      - id: 'c'
        text: '10'
      - id: 'd'
        text: 'No cambia'
    correctOptionId: 'a'
    explanation: >-
      Es el caso izquierda-izquierda: una rotación a la derecha deja al 20
      arriba, con 10 y 30 como hijos.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'En esta rotación a la derecha, ¿qué representa `x->derecho` antes de la segunda línea?'
    code: |-
      Nodo *x = y->izquierdo;
      y->izquierdo = x->derecho;
      x->derecho = y;
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Un nodo que se libera'
      - id: 'b'
        text: 'La nueva raíz'
      - id: 'c'
        text: 'El hijo derecho de `y`'
      - id: 'd'
        text: 'El subárbol con los valores entre `x` e `y`'
    correctOptionId: 'd'
    explanation: >-
      Ese subárbol cambia de padre: era hijo derecho de `x` y pasa a ser hijo
      izquierdo de `y`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Cuánto cuesta una rotación?'
    options:
      - id: 'a'
        text: 'O(n), porque mueve subárboles'
      - id: 'b'
        text: 'O(1), porque cambia unos pocos punteros'
      - id: 'c'
        text: 'O(log n), porque baja por el árbol'
      - id: 'd'
        text: 'Depende del tamaño del subárbol del medio'
    correctOptionId: 'b'
    explanation: >-
      Los subárboles se mueven enteros con un puntero, sin importar cuántos
      nodos tengan.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Se insertan 30, 10 y 20 en un AVL vacío. ¿Qué corrección hace falta?'
    options:
      - id: 'a'
        text: 'Ninguna'
      - id: 'b'
        text: 'Una rotación a la derecha'
      - id: 'c'
        text: 'Rotar el 10 a la izquierda y después el 30 a la derecha'
      - id: 'd'
        text: 'Una rotación a la izquierda'
    correctOptionId: 'c'
    explanation: >-
      Es un codo, el caso izquierda-derecha. Con una sola rotación solo
      cambiaría de lado.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Por qué cada nodo guarda su altura?'
    options:
      - id: 'a'
        text: 'Para no recorrer el subárbol cada vez que se calcula un factor'
      - id: 'b'
        text: 'Para mostrar el árbol'
      - id: 'c'
        text: 'Porque la regla de búsqueda la usa'
      - id: 'd'
        text: 'Para saber cuántos nodos tiene'
    correctOptionId: 'a'
    explanation: >-
      Calcularla de nuevo costaría recorrer todo el subárbol en cada inserción.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'Después de rotar a la derecha, `x` queda arriba e `y` abajo. ¿En qué orden se actualizan las alturas?'
    code: |-
      actualizar_altura(y);
      actualizar_altura(x);
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Da igual'
      - id: 'b'
        text: 'Primero `x` y después `y`'
      - id: 'c'
        text: 'Solo la de `x`'
      - id: 'd'
        text: 'Primero `y` y después `x`, como en el código'
    correctOptionId: 'd'
    explanation: >-
      La altura de `x` depende de la de `y`, que ahora es su hijo.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿Qué error tiene esta línea dentro de `insertar`, si `balancear` devuelve la raíz del subárbol?'
    code: |-
      balancear(*raiz);
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Se llama demasiadas veces'
      - id: 'b'
        text: 'No se enlaza la nueva raíz, y parte del árbol se pierde'
      - id: 'c'
        text: 'Libera la raíz'
      - id: 'd'
        text: 'Ninguno'
    correctOptionId: 'b'
    explanation: >-
      Tiene que ser `*raiz = balancear(*raiz);`. Después de una rotación, la
      raíz del subárbol es otro nodo.
  - kind: 'true-false'
    id: 'q13'
    prompt: 'Para buscar en un AVL sirve la misma función que en un árbol de búsqueda común.'
    correctAnswer: true
    explanation: >-
      Un AVL es un árbol de búsqueda. Lo que cambia es la garantía sobre su
      altura.
  - kind: 'single-choice'
    id: 'q14'
    prompt: 'Insertar en un AVL en el peor caso cuesta:'
    options:
      - id: 'a'
        text: 'O(1)'
      - id: 'b'
        text: 'O(n)'
      - id: 'c'
        text: 'O(log n)'
      - id: 'd'
        text: 'O(n log n)'
    correctOptionId: 'c'
    explanation: >-
      Se baja y se vuelve por un camino de altura O(log n), y cada corrección
      cuesta O(1).
  - kind: 'single-choice'
    id: 'q15'
    prompt: 'Los datos se cargan una vez, ya no cambian y se buscan muchas veces. ¿Qué es lo más sencillo?'
    options:
      - id: 'a'
        text: 'Un arreglo ordenado con búsqueda binaria'
      - id: 'b'
        text: 'Un árbol común con los datos ordenados'
      - id: 'c'
        text: 'Una lista circular'
      - id: 'd'
        text: 'Un AVL, siempre'
    correctOptionId: 'a'
    explanation: >-
      Busca en O(log n), no usa punteros y sus datos están juntos en la memoria.
---
