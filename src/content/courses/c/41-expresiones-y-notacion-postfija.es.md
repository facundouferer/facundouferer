---
title: 'Expresiones y Notación Postfija'
course: 'c'
slug: 'expresiones-y-notacion-postfija'
description: 'Evalúa expresiones aritméticas como lo hace un compilador: notación postfija, conversión con una pila de operadores y árboles de expresión.'
order: 41
lang: 'es'
published: true
---

Para calcular `2 + 3 * 4` no vas de izquierda a derecha: sabes que la multiplicación va primero. Un programa que recibe esa expresión como texto tiene que descubrirlo.

La solución clásica usa dos estructuras que ya conoces. Una **pila** ordena las operaciones y un **árbol** guarda la forma de la expresión. Es una versión pequeña de lo que hace el compilador con cada línea de tu programa.

## Objetivos

- Distinguir la notación infija, la prefija y la postfija.
- Evaluar una expresión postfija con una pila de números.
- Convertir de infija a postfija con una pila de operadores, respetando precedencia y paréntesis.
- Representar una expresión con un árbol y evaluarla en postorden.
- Relacionar los recorridos del árbol con las tres notaciones.
- Detectar expresiones mal formadas.

**Requisitos previos:** `estructuras-dinamicas-pilas`, `arboles-binarios` (recorridos) y `secuencias-de-caracteres`.

## Tres formas de escribir lo mismo

| Notación | Dónde va el operador | `(2 + 3) * 4` | `2 + 3 * 4` |
| --- | --- | --- | --- |
| **Infija** | entre los operandos | `(2 + 3) * 4` | `2 + 3 * 4` |
| **Prefija** | antes | `* + 2 3 4` | `+ 2 * 3 4` |
| **Postfija** | después | `2 3 + 4 *` | `2 3 4 * +` |

La infija es cómoda para las personas, pero necesita **precedencia** y **paréntesis**. La postfija no necesita ninguna de las dos cosas: el orden en que aparecen los operadores **es** el orden en que se calculan.

A la postfija también se la llama notación polaca inversa.

Para simplificar, en los programas de esta lección cada número es **un solo dígito**, y las operaciones son `+`, `-`, `*` y `/` entera.

## Evaluar una expresión postfija

Se recorre de izquierda a derecha con una pila de números:

- si llega un **número**, se apila
- si llega un **operador**, se desapilan dos números, se opera y se apila el resultado

```text
para cada símbolo s
    si s es un número
        apilar s
    si no
        b ← desapilar
        a ← desapilar
        apilar a s b
el resultado es lo único que queda en la pila
```

Con `2 3 4 * +`:

| Símbolo | Acción | Pila (tope a la derecha) |
| --- | --- | --- |
| `2` | apilar | 2 |
| `3` | apilar | 2 3 |
| `4` | apilar | 2 3 4 |
| `*` | 3 * 4 | 2 12 |
| `+` | 2 + 12 | 14 |

**El orden de los operandos importa.** El primero que se desapila es el de la **derecha**. En `8 2 -` sale primero el 2 y después el 8, y la cuenta es 8 - 2.

## De infija a postfija

Compara `2 + 3 * 4` con `2 3 4 * +`: los números aparecen **en el mismo orden**. Lo único que cambia de lugar son los operadores. Cada uno tiene que esperar a que se complete su operando derecho.

Los que esperan se guardan en una **pila de operadores**. Al llegar uno nuevo, los que tienen que calcularse antes salen primero.

```text
para cada símbolo s
    si s es un número
        escribirlo en la salida
    si s es (
        apilar s
    si s es )
        pasar operadores de la pila a la salida hasta encontrar (
        descartar el (
    si s es un operador
        mientras en el tope haya un operador de precedencia mayor o igual a la de s
            pasarlo a la salida
        apilar s
al terminar, pasar todos los que queden a la salida
```

Con `8 - (2 + 1) * 2`:

| Símbolo | Salida | Pila de operadores |
| --- | --- | --- |
| `8` | 8 | |
| `-` | 8 | - |
| `(` | 8 | - ( |
| `2` | 8 2 | - ( |
| `+` | 8 2 | - ( + |
| `1` | 8 2 1 | - ( + |
| `)` | 8 2 1 + | - |
| `*` | 8 2 1 + | - * |
| `2` | 8 2 1 + 2 | - * |
| fin | 8 2 1 + 2 * - | |

Cuando llega el `*`, en el tope está el `-`, de menor precedencia: sigue esperando, porque su operando derecho todavía no está completo.

¿Por qué "mayor **o igual**"? Por la asociatividad. `8 - 3 - 2` significa `(8 - 3) - 2`. Con "o igual", el primer `-` sale antes de apilar el segundo y se obtiene `8 3 - 2 -`, que da 3. Sin él se obtendría `8 3 2 - -`, que da 7.

El paréntesis de apertura funciona como un tabique en la pila: los operadores de afuera quedan debajo, y nada los saca hasta que se cierra.

## El programa

Los dos algoritmos usan pilas de tamaño fijo, porque el largo del texto limita cuántos elementos puede haber.

```c
#include <ctype.h>
#include <stdio.h>
#include <string.h>

enum { MAX = 64 };

int precedencia(char op) {
    return op == '*' || op == '/' ? 2 : 1;
}

bool es_operador(char c) {
    return c == '+' || c == '-' || c == '*' || c == '/';
}

/* escribe en salida la versión postfija; false si los paréntesis no cierran */
bool a_postfija(const char *infija, char salida[MAX]) {
    char pila[MAX];
    int tope = 0;          /* cantidad de operadores en la pila */
    int k = 0;

    if (strlen(infija) >= MAX) {
        return false;
    }
    for (const char *p = infija; *p != '\0'; p++) {
        if (isdigit((unsigned char)*p)) {
            salida[k++] = *p;
        } else if (*p == '(') {
            pila[tope++] = *p;
        } else if (*p == ')') {
            while (tope > 0 && pila[tope - 1] != '(') {
                salida[k++] = pila[--tope];
            }
            if (tope == 0) {
                return false;                    /* sobra un ) */
            }
            tope--;                              /* descarta el ( */
        } else if (es_operador(*p)) {
            while (tope > 0 && pila[tope - 1] != '('
                   && precedencia(pila[tope - 1]) >= precedencia(*p)) {
                salida[k++] = pila[--tope];
            }
            pila[tope++] = *p;
        } else if (*p != ' ') {
            return false;                        /* símbolo desconocido */
        }
    }
    while (tope > 0) {
        if (pila[tope - 1] == '(') {
            return false;                        /* falta un ) */
        }
        salida[k++] = pila[--tope];
    }
    salida[k] = '\0';
    return true;
}

/* evalúa una expresión postfija; false si está mal formada o divide por cero */
bool evaluar(const char *postfija, int *resultado) {
    int pila[MAX];
    int tope = 0;

    for (const char *p = postfija; *p != '\0'; p++) {
        if (isdigit((unsigned char)*p)) {
            pila[tope++] = *p - '0';
            continue;
        }
        if (tope < 2) {
            return false;                        /* faltan operandos */
        }
        int b = pila[--tope];                    /* primero sale el derecho */
        int a = pila[--tope];
        switch (*p) {
            case '+': pila[tope++] = a + b; break;
            case '-': pila[tope++] = a - b; break;
            case '*': pila[tope++] = a * b; break;
            default:
                if (b == 0) {
                    return false;
                }
                pila[tope++] = a / b;
        }
    }
    if (tope != 1) {
        return false;                            /* sobran operandos */
    }
    *resultado = pila[0];
    return true;
}

int main(void) {
    const char *expresiones[] = {
        "2 + 3 * 4", "(2 + 3) * 4", "8 - 3 - 2", "8 - (2 + 1) * 2", "(2 + 3", "2 + * 3",
    };

    for (size_t i = 0; i < sizeof expresiones / sizeof expresiones[0]; i++) {
        char postfija[MAX];
        int resultado;
        if (a_postfija(expresiones[i], postfija) && evaluar(postfija, &resultado)) {
            printf("%-16s %-8s = %d\n", expresiones[i], postfija, resultado);
        } else {
            printf("%-16s error\n", expresiones[i]);
        }
    }
    return 0;
}
```

Salida:

```text
2 + 3 * 4        234*+    = 14
(2 + 3) * 4      23+4*    = 20
8 - 3 - 2        83-2-    = 3
8 - (2 + 1) * 2  821+2*-  = 2
(2 + 3           error
2 + * 3          error
```

Cada símbolo entra una vez en la salida o en la pila, y sale de la pila a lo sumo una vez. Aunque haya un `while` dentro del `for`, el costo es `O(n)`.

La función `evaluar` detecta los errores con la cantidad de elementos: si al llegar un operador hay menos de dos, faltan operandos; si al final queda más de uno, sobran.

> Este programa acepta algunas expresiones mal escritas cuya forma postfija resulta válida, como `2 3 +`. Un analizador completo comprueba también que números y operadores se alternen. Es uno de los ejercicios.

## El árbol de una expresión

La postfija es una lista plana. La estructura completa se ve mejor en un árbol: los **operadores** son nodos internos y los **números** son hojas.

```text
  2 + 3 * 4           (2 + 3) * 4

     +                     *
    / \                   / \
   2   *                 +   4
      / \               / \
     3   4             2   3
```

Los paréntesis no aparecen. La forma del árbol dice qué se calcula primero: lo que está **más abajo**.

Los tres recorridos que conoces dan las tres notaciones:

| Recorrido | `(2 + 3) * 4` |
| --- | --- |
| Preorden | `* + 2 3 4` (prefija) |
| Inorden, agregando paréntesis | `((2 + 3) * 4)` (infija) |
| Postorden | `2 3 + 4 *` (postfija) |

Evaluar el árbol es un recorrido en **postorden**: primero se calcula cada hijo y después se aplica el operador.

Para construirlo se usa el algoritmo de evaluación, con un solo cambio: en la pila se guardan **árboles** en lugar de números. Un número crea una hoja. Un operador desapila dos árboles y los une debajo de un nodo nuevo.

```c
#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>

enum { MAX = 64 };

typedef struct Nodo {
    char simbolo;                 /* un dígito o un operador */
    struct Nodo *izquierdo;
    struct Nodo *derecho;
} Nodo;

Nodo *crear(char simbolo, Nodo *izquierdo, Nodo *derecho) {
    Nodo *n = malloc(sizeof *n);
    if (n != NULL) {
        *n = (Nodo){simbolo, izquierdo, derecho};
    }
    return n;
}

void destruir(Nodo *n) {
    if (n != NULL) {
        destruir(n->izquierdo);
        destruir(n->derecho);
        free(n);
    }
}

/* construye el árbol de una expresión postfija; NULL si hay un error.
   El llamador es dueño del árbol. */
Nodo *construir(const char *postfija) {
    Nodo *pila[MAX];
    int tope = 0;
    bool ok = true;

    for (const char *p = postfija; ok && *p != '\0'; p++) {
        Nodo *izquierdo = NULL;
        Nodo *derecho = NULL;
        bool es_numero = isdigit((unsigned char)*p) != 0;

        if (!es_numero && tope >= 2) {
            derecho = pila[--tope];
            izquierdo = pila[--tope];
        } else if (!es_numero) {
            ok = false;
        }
        if (ok && tope < MAX) {
            Nodo *n = crear(*p, izquierdo, derecho);
            if (n != NULL) {
                pila[tope++] = n;
                continue;
            }
        }
        ok = false;
        destruir(izquierdo);
        destruir(derecho);
    }
    if (ok && tope == 1) {
        return pila[0];
    }
    while (tope > 0) {
        destruir(pila[--tope]);
    }
    return NULL;
}

/* la expresión no puede contener una división por cero */
int calcular(const Nodo *n) {
    if (n->izquierdo == NULL) {
        return n->simbolo - '0';              /* hoja: un número */
    }
    int a = calcular(n->izquierdo);
    int b = calcular(n->derecho);
    switch (n->simbolo) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        default:  return a / b;
    }
}

void mostrar_infija(const Nodo *n) {
    if (n->izquierdo == NULL) {
        printf("%c", n->simbolo);
        return;
    }
    printf("(");
    mostrar_infija(n->izquierdo);
    printf(" %c ", n->simbolo);
    mostrar_infija(n->derecho);
    printf(")");
}

int main(void) {
    Nodo *arbol = construir("821+2*-");
    if (arbol == NULL) {
        fprintf(stderr, "Expresión inválida\n");
        return EXIT_FAILURE;
    }
    mostrar_infija(arbol);
    printf(" = %d\n", calcular(arbol));
    destruir(arbol);
    return EXIT_SUCCESS;
}
```

Salida:

```text
(8 - ((2 + 1) * 2)) = 2
```

¿Para qué sirve el árbol, si la pila ya daba el resultado? Con el árbol se puede evaluar la misma expresión muchas veces, simplificarla o traducirla a otro lenguaje. Un compilador construye uno para cada expresión y genera las instrucciones recorriéndolo.

## Errores comunes

- **Invertir los operandos.** El primero que sale de la pila es el derecho. Con `+` y `*` no se nota; con `-` y `/`, sí.
- **Usar `>` en lugar de `>=`** al comparar precedencias. `8 - 3 - 2` da 7.
- **Sacar operadores a través de un `(`.** El paréntesis detiene la descarga.
- **Olvidar vaciar la pila al final.** Faltan operadores en la salida.
- **Desapilar sin comprobar** que haya dos operandos.
- **Escribir los paréntesis en la salida.** La postfija no los lleva.

## Resumen

- En la notación **postfija** el operador va después de sus operandos y no hacen falta precedencia ni paréntesis.
- Se evalúa con una pila de números: apilar los números y operar con los dos últimos.
- Para convertir desde infija se usa una pila de **operadores**, que salen cuando llega otro de precedencia menor o igual, un `)` o el final.
- Un **árbol de expresión** tiene operadores en los nodos internos y números en las hojas.
- Los recorridos preorden, inorden y postorden dan las notaciones prefija, infija y postfija.
- Evaluar, convertir y construir el árbol cuestan `O(n)`.

## Ejercicios prácticos

### Ejercicio 1: a mano

Convierte a postfija y evalúa: a) `7 - 2 * 3`, b) `(7 - 2) * 3`, c) `8 / 4 / 2`, d) `1 + (6 - 2) * (3 + 1)`.

<details><summary>Ver solución</summary>

| Infija | Postfija | Resultado |
| --- | --- | --- |
| `7 - 2 * 3` | `7 2 3 * -` | 1 |
| `(7 - 2) * 3` | `7 2 - 3 *` | 15 |
| `8 / 4 / 2` | `8 4 / 2 /` | 1 |
| `1 + (6 - 2) * (3 + 1)` | `1 6 2 - 3 1 + * +` | 17 |

</details>

### Ejercicio 2: sigue la pila

Muestra el contenido de la pila al evaluar `9 3 / 2 5 * +` después de cada símbolo. ¿Cuál es la expresión infija?

<details><summary>Ver solución</summary>

| Símbolo | Pila |
| --- | --- |
| `9` | 9 |
| `3` | 9 3 |
| `/` | 3 |
| `2` | 3 2 |
| `5` | 3 2 5 |
| `*` | 3 10 |
| `+` | 13 |

Infija: `9 / 3 + 2 * 5`.

</details>

### Ejercicio 3: números y operadores alternados

Escribe `bool bien_escrita(const char *infija)`, que comprueba que números y operadores se alternen: se empieza esperando un número o un `(`, y después de un número o un `)` tiene que venir un operador, un `)` o el final. Úsala para rechazar `2 3 +`.

<details><summary>Ver solución</summary>

```c
#include <ctype.h>
#include <stdio.h>

bool bien_escrita(const char *infija) {
    bool espera_operando = true;

    for (const char *p = infija; *p != '\0'; p++) {
        if (*p == ' ') {
            continue;
        }
        if (isdigit((unsigned char)*p)) {
            if (!espera_operando) {
                return false;
            }
            espera_operando = false;
        } else if (*p == '(') {
            if (!espera_operando) {
                return false;
            }
        } else if (*p == ')') {
            if (espera_operando) {
                return false;
            }
        } else {                            /* operador */
            if (espera_operando) {
                return false;
            }
            espera_operando = true;
        }
    }
    return !espera_operando;
}

int main(void) {
    const char *casos[] = {"2 + 3", "2 3 +", "(4 - 1) * 2", "2 +", "2 (3)"};
    for (int i = 0; i < 5; i++) {
        printf("%-12s %s\n", casos[i], bien_escrita(casos[i]) ? "bien" : "mal");
    }
    return 0;
}
```

Salida:

```text
2 + 3        bien
2 3 +        mal
(4 - 1) * 2  bien
2 +          mal
2 (3)        mal
```

Una sola bandera alcanza para recordar lo que hace falta del pasado. La cantidad de paréntesis la sigue controlando `a_postfija`.

</details>

### Ejercicio 4: contar operaciones

En el árbol de una expresión, ¿qué cuentan los nodos internos? Escribe `int operaciones(const Nodo *n)` y di cuántas hay en `(1 + 2) * (3 + 4) - 5`.

<details><summary>Ver solución</summary>

Cada nodo interno es un operador, así que cuentan las operaciones que se realizan.

```c
int operaciones(const Nodo *n) {
    if (n->izquierdo == NULL) {
        return 0;                           /* un número no opera */
    }
    return 1 + operaciones(n->izquierdo) + operaciones(n->derecho);
}
```

En `(1 + 2) * (3 + 4) - 5` hay 4 operaciones y 5 números. Con operadores de dos operandos, siempre hay un número más que operaciones.

</details>
