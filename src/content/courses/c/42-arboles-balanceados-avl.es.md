---
title: 'Árboles Balanceados (AVL)'
course: 'c'
slug: 'arboles-balanceados-avl'
description: 'Mantén un árbol de búsqueda siempre bajo: altura, factor de balance, los cuatro casos de desbalance y las rotaciones que garantizan búsquedas en O(log n).'
order: 42
lang: 'es'
published: true
---

Un árbol binario de búsqueda promete encontrar un dato entre un millón en unos 20 pasos. Pero si los datos llegan ordenados, el árbol se convierte en una lista y la promesa se rompe: puede necesitar un millón.

Un **árbol AVL** se corrige solo. Después de cada inserción comprueba si alguna rama creció demasiado y, si es así, reacomoda unos pocos punteros. El nombre viene de sus autores, Adelson-Velski y Landis, que lo publicaron en 1962.

## Objetivos

- Explicar por qué un árbol de búsqueda puede degenerar.
- Calcular la altura y el **factor de balance** de un nodo.
- Hacer una rotación a izquierda y a derecha, y justificar que conserva el orden.
- Reconocer los cuatro casos de desbalance.
- Insertar en un AVL y seguir el proceso a mano.
- Valorar cuándo conviene un árbol balanceado.

**Requisitos previos:** `arboles-binarios` (inserción, altura y costo), `recursividad` y `punteros-arreglos-y-estructuras`.

## El problema

Inserta 10, 20, 30, 40, 50 en un árbol de búsqueda común y en uno balanceado:

```text
  común                       balanceado

  10                              20
    \                            /  \
     20                        10    40
       \                            /  \
        30                        30    50
          \
           40
             \
              50

  altura 5                    altura 3
```

Los dos contienen lo mismo y los dos cumplen la regla: menores a la izquierda, mayores a la derecha. Lo que cambia es la **forma**, y el costo de buscar depende de la altura.

## Altura y factor de balance

Con la convención de `arboles-binarios`, un árbol vacío tiene altura 0 y una hoja, altura 1.

El **factor de balance** de un nodo es la diferencia entre las alturas de sus dos lados:

```text
factor = altura(izquierdo) - altura(derecho)
```

| Factor | Significado |
| --- | --- |
| 0 | los dos lados miden lo mismo |
| 1 | el izquierdo es un nivel más alto |
| -1 | el derecho es un nivel más alto |
| 2 o -2 | **desbalanceado**: hay que corregir |

Un árbol es **AVL** si es de búsqueda y **todos** sus nodos tienen factor -1, 0 o 1. No se pide que sea perfecto, solo que ningún nodo tenga un lado más de un nivel más alto que el otro. Con esa condición, la altura nunca supera unas 1,44 veces `log₂ n`.

Calcular la altura recorriendo el árbol en cada inserción costaría `O(n)`. Por eso cada nodo **guarda** la suya y se actualiza al volver de la recursión.

## La rotación

La corrección es una **rotación**: un hijo sube a ocupar el lugar de su padre, y el padre baja.

```text
      y                          x
     / \     a la derecha       / \
    x   C    ------------>     A   y
   / \                            / \
  A   B      <------------       B   C
             a la izquierda
```

`A`, `B` y `C` son subárboles enteros, que pueden estar vacíos. En la rotación a la derecha, `x` sube e `y` pasa a ser su hijo derecho. ¿Qué pasa con `B`, que estaba a la derecha de `x`? Pasa a ser el hijo izquierdo de `y`.

**¿Se conserva el orden?** En el dibujo de la izquierda, los valores en orden son A, x, B, y, C. En el de la derecha, también. `B` contiene los valores que están entre `x` e `y`, y en los dos árboles queda entre ellos. Una rotación cambia la forma, nunca el orden.

En el código son dos cambios de punteros y dos alturas para recalcular:

```c
Nodo *rotar_derecha(Nodo *y) {
    Nodo *x = y->izquierdo;
    y->izquierdo = x->derecho;     /* B cambia de padre */
    x->derecho = y;
    actualizar_altura(y);          /* primero el que quedó abajo */
    actualizar_altura(x);
    return x;                      /* la nueva raíz de este subárbol */
}
```

La función devuelve la nueva raíz, para que el padre pueda enlazarla. El orden al actualizar importa: la altura de `x` depende de la de `y`.

El costo es constante. No importa que `A`, `B` y `C` tengan miles de nodos, porque se mueven enteros con un puntero.

## Los cuatro casos

Al insertar, el desbalance aparece en el camino desde el nodo nuevo hasta la raíz. Se corrige en el **primero** que se encuentra al subir. El caso depende de en qué hijo y en qué nieto está la rama que creció:

| Caso | Factor del nodo | Dónde creció | Corrección |
| --- | --- | --- | --- |
| Izquierda-izquierda | 2 | lado izquierdo del hijo izquierdo | rotar a la derecha |
| Derecha-derecha | -2 | lado derecho del hijo derecho | rotar a la izquierda |
| Izquierda-derecha | 2 | lado derecho del hijo izquierdo | rotar el hijo a la izquierda y el nodo a la derecha |
| Derecha-izquierda | -2 | lado izquierdo del hijo derecho | rotar el hijo a la derecha y el nodo a la izquierda |

Los dos primeros son una **línea recta** y se resuelven con una rotación:

```text
  30                20
  /                /  \
 20      -->     10    30
 /
10
```

Los otros dos son un **codo**. Una sola rotación no alcanza: solo cambia el codo de lado. Primero se endereza y después se rota:

```text
  30              30              20
  /               /              /  \
 10      -->    20      -->    10    30
   \            /
    20        10

        rotar 10          rotar 30
     a la izquierda     a la derecha
```

El valor del medio es el que termina arriba, en los cuatro casos.

## Insertar

Es la inserción de siempre, con tres pasos más **a la vuelta** de la recursión: actualizar la altura, calcular el factor y corregir si hace falta.

```text
insertar(nodo, dato)
    si nodo es vacío
        devolver un nodo nuevo
    insertar en el lado que corresponde
    actualizar la altura de nodo
    devolver nodo balanceado
```

Como la recursión vuelve por el mismo camino por el que bajó, revisa justo los nodos cuya altura pudo cambiar.

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int dato;
    int altura;
    struct Nodo *izquierdo;
    struct Nodo *derecho;
} Nodo;

int altura(const Nodo *n) {
    return n == NULL ? 0 : n->altura;
}

int factor(const Nodo *n) {
    return altura(n->izquierdo) - altura(n->derecho);
}

void actualizar_altura(Nodo *n) {
    int i = altura(n->izquierdo);
    int d = altura(n->derecho);
    n->altura = 1 + (i > d ? i : d);
}

Nodo *rotar_derecha(Nodo *y) {
    Nodo *x = y->izquierdo;
    y->izquierdo = x->derecho;
    x->derecho = y;
    actualizar_altura(y);
    actualizar_altura(x);
    return x;
}

Nodo *rotar_izquierda(Nodo *x) {
    Nodo *y = x->derecho;
    x->derecho = y->izquierdo;
    y->izquierdo = x;
    actualizar_altura(x);
    actualizar_altura(y);
    return y;
}

/* corrige el nodo si hace falta y devuelve la raíz del subárbol */
Nodo *balancear(Nodo *n) {
    if (factor(n) == 2) {
        if (factor(n->izquierdo) < 0) {                     /* codo */
            n->izquierdo = rotar_izquierda(n->izquierdo);
        }
        return rotar_derecha(n);
    }
    if (factor(n) == -2) {
        if (factor(n->derecho) > 0) {                       /* codo */
            n->derecho = rotar_derecha(n->derecho);
        }
        return rotar_izquierda(n);
    }
    return n;
}

/* inserta dato en *raiz; false solo si no hay memoria. Los repetidos se ignoran. */
bool insertar(Nodo **raiz, int dato) {
    if (*raiz == NULL) {
        *raiz = malloc(sizeof **raiz);
        if (*raiz == NULL) {
            return false;
        }
        **raiz = (Nodo){dato, 1, NULL, NULL};
        return true;
    }
    bool ok = true;
    if (dato < (*raiz)->dato) {
        ok = insertar(&(*raiz)->izquierdo, dato);
    } else if (dato > (*raiz)->dato) {
        ok = insertar(&(*raiz)->derecho, dato);
    }
    actualizar_altura(*raiz);
    *raiz = balancear(*raiz);
    return ok;
}

/* muestra el árbol acostado: la raíz a la izquierda y los mayores arriba */
void mostrar(const Nodo *n, int nivel) {
    if (n != NULL) {
        mostrar(n->derecho, nivel + 1);
        printf("%*s%d\n", nivel * 4, "", n->dato);
        mostrar(n->izquierdo, nivel + 1);
    }
}

void destruir(Nodo *n) {
    if (n != NULL) {
        destruir(n->izquierdo);
        destruir(n->derecho);
        free(n);
    }
}

int main(void) {
    int datos[] = {10, 20, 30, 40, 50, 25};
    Nodo *raiz = NULL;

    for (int i = 0; i < 6; i++) {
        if (!insertar(&raiz, datos[i])) {
            fprintf(stderr, "Sin memoria\n");
            destruir(raiz);
            return EXIT_FAILURE;
        }
    }
    mostrar(raiz, 0);
    printf("Altura: %d\n", altura(raiz));
    destruir(raiz);
    return EXIT_SUCCESS;
}
```

Salida:

```text
        50
    40
30
        25
    20
        10
Altura: 3
```

### El proceso paso a paso

| Se inserta | Primer nodo desbalanceado | Caso | Resultado |
| --- | --- | --- | --- |
| 10, 20 | ninguno | | 10 con 20 a la derecha |
| 30 | 10 (factor -2) | derecha-derecha | 20 es la raíz, con 10 y 30 |
| 40 | ninguno | | 40 a la derecha de 30 |
| 50 | 30 (factor -2) | derecha-derecha | 40 sube, con 30 y 50 |
| 25 | 20 (factor -2) | derecha-izquierda | 30 es la raíz, con 20 y 40 |

En el último paso, el 25 va a la izquierda del 30, que es hijo izquierdo del 40. El nodo 20 tiene el lado derecho dos niveles más alto, y la rama creció hacia la **izquierda** del 40: es un codo. Se rota el 40 a la derecha y después el 20 a la izquierda. El 25, que estaba entre el 20 y el 30, queda como hijo derecho del 20.

## Buscar y eliminar

**Buscar** no cambia: un AVL es un árbol de búsqueda, y sirve la misma función. Lo que cambia es la garantía: como la altura es `O(log n)`, la búsqueda también lo es, **siempre**.

**Eliminar** funciona como en `arboles-binarios` y agrega los mismos tres pasos a la vuelta. Hay una diferencia: una inserción necesita como máximo una corrección (simple o doble), y una eliminación puede necesitar varias, una por nivel. El costo sigue siendo `O(log n)`.

## ¿Cuándo conviene?

| | Árbol común | AVL | Arreglo ordenado |
| --- | --- | --- | --- |
| Buscar, peor caso | `O(n)` | `O(log n)` | `O(log n)` |
| Insertar, peor caso | `O(n)` | `O(log n)` | `O(n)` |
| Recorrer en orden | `O(n)` | `O(n)` | `O(n)` |
| Memoria extra | dos punteros por dato | dos punteros y la altura | ninguna |
| Código | sencillo | más complejo | sencillo |

- Si los datos **no cambian**, un arreglo ordenado con búsqueda binaria es más simple y más rápido.
- Si cambian y hay que buscarlos mucho o recorrerlos en orden, conviene un árbol balanceado.
- Un árbol común alcanza si los datos llegan en un orden al azar y no necesitas garantías.

Los árboles **rojinegros** resuelven el mismo problema con una condición más flexible: quedan algo más altos, pero hacen menos rotaciones. Muchas bibliotecas de otros lenguajes los usan.

## Errores comunes

- **No enlazar la raíz que devuelve la rotación.** El padre sigue apuntando al nodo que bajó, y parte del árbol se pierde.
- **Actualizar las alturas en el orden equivocado.** Primero el nodo que bajó y después el que subió.
- **Olvidar el subárbol del medio.** Es `B`, que cambia de padre.
- **Resolver un codo con una sola rotación.** El árbol queda igual de alto.
- **Calcular el factor con las alturas viejas.** Se actualiza la altura antes de mirar el factor.
- **Pedir la altura de un puntero nulo.** Una función que devuelve 0 para `NULL` evita el problema.

## Resumen

- El costo de un árbol de búsqueda depende de su **altura**, y con datos ordenados puede degenerar.
- El **factor de balance** es la altura izquierda menos la derecha. En un AVL vale -1, 0 o 1 en todos los nodos.
- Una **rotación** cambia la forma sin cambiar el orden y cuesta `O(1)`.
- Hay cuatro casos: dos en línea, con una rotación, y dos en codo, con dos.
- La inserción corrige a la vuelta de la recursión.
- Buscar, insertar y eliminar son `O(log n)` en el peor caso.

## Ejercicios prácticos

### Ejercicio 1: factores a mano

En el árbol de la raíz 50, con hijos 30 y 70, donde 30 tiene un hijo izquierdo 20 y 20 tiene un hijo izquierdo 10, calcula la altura y el factor de cada nodo. ¿Es AVL?

<details><summary>Ver solución</summary>

| Nodo | Altura | Factor |
| --- | --- | --- |
| 10 | 1 | 0 |
| 20 | 2 | 1 |
| 30 | 3 | **2** |
| 70 | 1 | 0 |
| 50 | 4 | **2** |

No es AVL. El primero al subir desde el 10 es el 30, en el caso izquierda-izquierda. Con una rotación a la derecha, el 20 sube con 10 y 30 como hijos. La altura del 50 pasa a ser 3 y su factor, 1: con una sola corrección se arreglan los dos.

</details>

### Ejercicio 2: reconoce el caso

¿Qué caso se produce y qué árbol queda al insertar, en un árbol vacío: a) 3, 2, 1; b) 1, 3, 2; c) 3, 1, 2?

<details><summary>Ver solución</summary>

- a) Izquierda-izquierda: una rotación a la derecha.
- b) Derecha-izquierda: rotar el 3 a la derecha y el 1 a la izquierda.
- c) Izquierda-derecha: rotar el 1 a la izquierda y el 3 a la derecha.

Los tres terminan igual: 2 en la raíz, con 1 y 3 como hijos.

</details>

### Ejercicio 3: ¿es AVL?

Escribe una función que compruebe si un árbol cumple la condición de balance **sin confiar** en las alturas guardadas. Tiene que recorrer cada nodo una sola vez.

<details><summary>Ver solución</summary>

```c
#include <stdio.h>

typedef struct Nodo {
    int dato;
    struct Nodo *izquierdo;
    struct Nodo *derecho;
} Nodo;

/* devuelve la altura, o -1 si algún nodo está desbalanceado */
int altura_si_balanceado(const Nodo *n) {
    if (n == NULL) {
        return 0;
    }
    int i = altura_si_balanceado(n->izquierdo);
    int d = altura_si_balanceado(n->derecho);
    if (i < 0 || d < 0 || i - d > 1 || d - i > 1) {
        return -1;
    }
    return 1 + (i > d ? i : d);
}

int main(void) {
    Nodo uno = {1, NULL, NULL};
    Nodo tres = {3, NULL, NULL};
    Nodo dos = {2, &uno, &tres};

    Nodo c = {30, NULL, NULL};
    Nodo b = {20, NULL, &c};
    Nodo a = {10, NULL, &b};

    printf("%d %d\n", altura_si_balanceado(&dos), altura_si_balanceado(&a));
    return 0;
}
```

Salida:

```text
2 -1
```

Un solo valor lleva dos informaciones: la altura, o la señal de que hay un desbalance. Es una buena función para probar la inserción.

</details>

### Ejercicio 4: encuentra el error

Con esta versión de la inserción, el árbol pierde nodos. ¿Por qué?

```c
actualizar_altura(*raiz);
balancear(*raiz);
return ok;
```

<details><summary>Ver solución</summary>

Se ignora el valor que devuelve `balancear`. Después de una rotación, la raíz del subárbol es **otro** nodo, pero `*raiz` sigue apuntando al que bajó. El que subió y toda su otra rama dejan de ser accesibles: se pierden datos y memoria.

La línea correcta es `*raiz = balancear(*raiz);`. Como `raiz` es la dirección del campo del padre, esa asignación enlaza la nueva raíz donde corresponde.

</details>
