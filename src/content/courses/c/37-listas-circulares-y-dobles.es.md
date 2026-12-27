---
title: 'Listas Circulares y Dobles'
course: 'c'
slug: 'listas-circulares-y-dobles'
description: 'Construye listas circulares para turnos que se repiten y listas dobles con centinela para insertar y quitar en cualquier punto en tiempo constante.'
order: 37
lang: 'es'
published: true
---

En una ronda no hay un primero ni un último: después de cada persona viene otra, y después de la última vuelve la primera. Los turnos de un juego, las canciones en modo repetición y los procesos que se reparten un procesador funcionan así.

En `estructuras-dinamicas-listas` el último nodo apuntaba a `NULL`. Si en cambio apunta al primero, la lista se vuelve **circular**. En esta lección verás qué problemas resuelve esa forma y cómo se combina con los enlaces dobles.

## Objetivos

- Explicar en qué se diferencia una lista circular de una lineal.
- Insertar y quitar en una lista circular con un puntero al **último**.
- Recorrer un anillo sin entrar en un ciclo infinito.
- Resolver un problema de turnos con eliminación.
- Usar un nodo **centinela** para evitar los casos especiales.
- Insertar y quitar junto a un nodo conocido en `O(1)`.

**Requisitos previos:** `estructuras-dinamicas-listas` (nodos, propiedad y lista doble), `memoria-dinamica` y `propiedad-y-errores-de-memoria`.

## La lista circular simple

```text
      +------------------------------+
      |                              |
      v                              |
   [ 10 | *]--> [ 20 | *]--> [ 30 | *]
                                ^
                                |
                              ultimo
```

Ningún nodo tiene `NULL` como siguiente. La lista se maneja con un puntero al **último** nodo y no al primero. ¿Por qué? Porque desde el último se llega al primero con un paso: `ultimo->siguiente`. Con un solo puntero tienes los dos extremos, e insertar en cualquiera de ellos es `O(1)`.

Hay dos casos especiales:

- **Lista vacía:** `ultimo` vale `NULL`.
- **Un solo nodo:** se apunta a sí mismo.

### Insertar al final

El nodo nuevo queda entre el último y el primero, y después pasa a ser el último:

```c
bool insertar_final(Nodo **ultimo, int dato) {
    Nodo *nuevo = malloc(sizeof *nuevo);
    if (nuevo == NULL) {
        return false;
    }
    nuevo->dato = dato;
    if (*ultimo == NULL) {
        nuevo->siguiente = nuevo;                  /* solo en la ronda */
    } else {
        nuevo->siguiente = (*ultimo)->siguiente;   /* apunta al primero */
        (*ultimo)->siguiente = nuevo;
    }
    *ultimo = nuevo;
    return true;
}
```

Si quitas la última asignación, `*ultimo = nuevo`, el mismo código inserta **al principio**: el nodo queda después del último, o sea, primero. En una lista vacía esa asignación hace falta igual.

### Recorrer

El ciclo de las listas lineales, `while (actual != NULL)`, aquí **no termina nunca**. Hay que detenerse al volver al punto de partida. Como al empezar ya estás en él, la condición se comprueba **después** del primer paso: es un trabajo para `do-while`.

```c
void mostrar(const Nodo *ultimo) {
    if (ultimo == NULL) {
        return;
    }
    const Nodo *actual = ultimo->siguiente;        /* el primero */
    do {
        printf("%d ", actual->dato);
        actual = actual->siguiente;
    } while (actual != ultimo->siguiente);
    printf("\n");
}
```

## Un problema de turnos

> `n` personas en ronda, numeradas desde 1. Se cuenta de a `k` y la persona en la que cae la cuenta sale. Se sigue contando desde la siguiente. ¿Quién queda al final?

Es el **problema de Josefo**. Con `n = 5` y `k = 2`, a mano: salen 2, 4, 1 y 5, y queda el 3.

La lista circular copia la situación tal cual: avanzar es seguir el enlace, y salir es quitar el nodo. No hay que preguntar si se llegó al final, porque no hay final.

Para quitar un nodo de una lista simple hace falta el **anterior**. Por eso el programa avanza `k - 1` pasos y se detiene justo antes del que sale.

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int dato;
    struct Nodo *siguiente;
} Nodo;

bool insertar_final(Nodo **ultimo, int dato) {
    Nodo *nuevo = malloc(sizeof *nuevo);
    if (nuevo == NULL) {
        return false;
    }
    nuevo->dato = dato;
    if (*ultimo == NULL) {
        nuevo->siguiente = nuevo;
    } else {
        nuevo->siguiente = (*ultimo)->siguiente;
        (*ultimo)->siguiente = nuevo;
    }
    *ultimo = nuevo;
    return true;
}

/* quita el primero y devuelve su dato; la lista no puede estar vacía */
int quitar_primero(Nodo **ultimo) {
    Nodo *primero = (*ultimo)->siguiente;
    int dato = primero->dato;
    if (primero == *ultimo) {
        *ultimo = NULL;                            /* era el único */
    } else {
        (*ultimo)->siguiente = primero->siguiente;
    }
    free(primero);
    return dato;
}

int main(void) {
    int n = 5;
    int k = 2;
    Nodo *ultimo = NULL;

    for (int i = 1; i <= n; i++) {
        if (!insertar_final(&ultimo, i)) {
            fprintf(stderr, "Sin memoria\n");
            while (ultimo != NULL) {
                quitar_primero(&ultimo);
            }
            return EXIT_FAILURE;
        }
    }

    while (ultimo->siguiente != ultimo) {          /* mientras haya más de uno */
        for (int paso = 1; paso < k; paso++) {
            ultimo = ultimo->siguiente;            /* gira la ronda */
        }
        printf("Sale %d\n", quitar_primero(&ultimo));
    }
    printf("Queda %d\n", quitar_primero(&ultimo));
    return EXIT_SUCCESS;
}
```

Salida:

```text
Sale 2
Sale 4
Sale 1
Sale 5
Queda 3
```

Observa `ultimo = ultimo->siguiente`. No mueve ningún dato: cambia **desde dónde se mira** la ronda. El que era primero pasa a ser último. Esa operación, girar, cuesta un paso, y en un arreglo obligaría a correr todos los elementos.

Cada persona que sale cuesta `k` pasos, así que el total es `O(n * k)`.

## La lista doble con centinela

La lista doble que viste antes tiene varios casos especiales: insertar en una lista vacía, al principio, al final, en el medio. Cada uno necesita su `if`, y cada `if` es una oportunidad de equivocarse.

Hay una forma de eliminarlos todos. Se agrega un nodo que no guarda datos, el **centinela**, y la lista se hace circular en los dos sentidos:

```text
   +--> [centinela] <--> [ 10 ] <--> [ 20 ] <--> [ 30 ] <--+
   |                                                       |
   +-------------------------------------------------------+
```

- El primero es `centinela.siguiente`.
- El último es `centinela.anterior`.
- En la lista vacía, el centinela se apunta a sí mismo en los dos sentidos.

La ventaja es que **todo nodo tiene siempre un anterior y un siguiente**. Insertar es siempre insertar entre dos nodos, y quitar es siempre unir a los dos vecinos.

```c
/* coloca nuevo justo después de donde */
void enganchar(Nodo *donde, Nodo *nuevo) {
    nuevo->anterior = donde;
    nuevo->siguiente = donde->siguiente;
    donde->siguiente->anterior = nuevo;
    donde->siguiente = nuevo;
}

/* une a los vecinos del nodo, que queda suelto */
void desenganchar(Nodo *nodo) {
    nodo->anterior->siguiente = nodo->siguiente;
    nodo->siguiente->anterior = nodo->anterior;
}
```

No hay ningún `if`. En `enganchar`, el orden importa: `donde->siguiente` se usa tres veces y se cambia **al final**. Si se cambiara antes, se perdería la referencia al nodo que seguía.

| Quiero insertar | Llamada |
| --- | --- |
| al principio | `enganchar(&lista.centinela, nuevo)` |
| al final | `enganchar(lista.centinela.anterior, nuevo)` |
| después de un nodo `p` | `enganchar(p, nuevo)` |
| antes de un nodo `p` | `enganchar(p->anterior, nuevo)` |

## El programa: una lista de reproducción

> Una lista de canciones con repetición. Se puede avanzar, retroceder y quitar la canción que está sonando.

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int cancion;
    struct Nodo *anterior;
    struct Nodo *siguiente;
} Nodo;

typedef struct {
    Nodo centinela;             /* no guarda una canción */
} Lista;

void iniciar(Lista *l) {
    l->centinela.anterior = &l->centinela;
    l->centinela.siguiente = &l->centinela;
}

void enganchar(Nodo *donde, Nodo *nuevo) {
    nuevo->anterior = donde;
    nuevo->siguiente = donde->siguiente;
    donde->siguiente->anterior = nuevo;
    donde->siguiente = nuevo;
}

void quitar(Nodo *nodo) {
    nodo->anterior->siguiente = nodo->siguiente;
    nodo->siguiente->anterior = nodo->anterior;
    free(nodo);
}

bool agregar_final(Lista *l, int cancion) {
    Nodo *nuevo = malloc(sizeof *nuevo);
    if (nuevo == NULL) {
        return false;
    }
    nuevo->cancion = cancion;
    enganchar(l->centinela.anterior, nuevo);
    return true;
}

/* la canción que sigue, salteando el centinela al dar la vuelta */
Nodo *proxima(Lista *l, Nodo *actual) {
    Nodo *n = actual->siguiente;
    return n == &l->centinela ? n->siguiente : n;
}

Nodo *previa(Lista *l, Nodo *actual) {
    Nodo *n = actual->anterior;
    return n == &l->centinela ? n->anterior : n;
}

void mostrar(const Lista *l) {
    for (const Nodo *n = l->centinela.siguiente; n != &l->centinela; n = n->siguiente) {
        printf("%d ", n->cancion);
    }
    printf("\n");
}

void destruir(Lista *l) {
    while (l->centinela.siguiente != &l->centinela) {
        quitar(l->centinela.siguiente);
    }
}

int main(void) {
    Lista lista;
    iniciar(&lista);
    for (int c = 1; c <= 4; c++) {
        if (!agregar_final(&lista, c)) {
            fprintf(stderr, "Sin memoria\n");
            destruir(&lista);
            return EXIT_FAILURE;
        }
    }
    mostrar(&lista);

    Nodo *sonando = lista.centinela.siguiente;     /* la 1 */
    sonando = previa(&lista, sonando);             /* da la vuelta: la 4 */
    printf("Suena %d\n", sonando->cancion);

    Nodo *siguiente = proxima(&lista, sonando);    /* guardar antes de quitar */
    quitar(sonando);
    sonando = siguiente;
    printf("Suena %d\n", sonando->cancion);

    mostrar(&lista);
    destruir(&lista);
    return EXIT_SUCCESS;
}
```

Salida:

```text
1 2 3 4 
Suena 4
Suena 1
1 2 3 
```

Tres detalles:

- El recorrido vuelve a ser un `for` común: empieza después del centinela y termina al encontrarlo. Con la lista vacía no da ninguna vuelta.
- `quitar` no busca nada. Recibe el nodo y lo saca en `O(1)`, esté donde esté.
- Antes de quitar la canción que suena se guarda la próxima. Leer `sonando->siguiente` después de `free` sería usar memoria liberada.

> **Cuidado al copiar.** Los nodos vecinos guardan la dirección del centinela, que está **dentro** de la estructura `Lista`. Copiarla con `otra = lista` deja enlaces que apuntan a la original. Pasa siempre la lista por puntero.

## ¿Cuál conviene?

| Estructura | Punteros por nodo | Quitar un nodo conocido | Retroceder | Sirve para |
| --- | --- | --- | --- | --- |
| Simple lineal | 1 | `O(n)`: busca el anterior | no | pilas, recorridos en un sentido |
| Simple circular | 1 | `O(n)`; `O(1)` si se tiene el anterior | no | turnos y rondas |
| Doble con centinela | 2 | `O(1)` | sí | quitar o insertar en cualquier punto |

Ninguna permite acceder al elemento `i` sin recorrer. Y como sus nodos están dispersos en la memoria, un arreglo suele ganar si solo se agrega al final y se recorre.

## Errores comunes

- **Recorrer un anillo con `!= NULL`.** El ciclo no termina.
- **Recorrer con `while (actual != primero)`** empezando en el primero. No da ninguna vuelta.
- **Olvidar el caso de un solo nodo** al quitar en la circular simple. `ultimo` queda señalando memoria liberada.
- **Cambiar `donde->siguiente` antes de usarlo.** Se pierde el resto de la lista.
- **Tratar el centinela como un dato.** Al dar la vuelta hay que saltearlo.
- **Usar un nodo después de liberarlo.** Guarda antes el vecino que necesites.

## Resumen

- En una **lista circular**, el último nodo apunta al primero. Con un puntero al último se llega a los dos extremos.
- Se recorre con `do-while`, hasta volver al punto de partida.
- Girar la ronda es mover un puntero, sin tocar los datos.
- Un **centinela** es un nodo sin datos que elimina los casos especiales.
- En una lista doble, insertar o quitar junto a un nodo conocido es `O(1)`.
- El precio son más enlaces para mantener y más memoria por elemento.

## Ejercicios prácticos

### Ejercicio 1: sigue la ronda

Con `n = 6` y `k = 3`, ¿en qué orden salen las personas y quién queda?

<details><summary>Ver solución</summary>

| Ronda, desde donde se cuenta | Sale |
| --- | --- |
| 1 2 3 4 5 6 | 3 |
| 4 5 6 1 2 | 6 |
| 1 2 4 5 | 4 |
| 5 1 2 | 2 |
| 5 1 | 5 |
| 1 | queda |

Con dos personas, la cuenta de tres pasa por 5, 1 y otra vez 5.

</details>

### Ejercicio 2: contar los nodos

Escribe `size_t contar(const Nodo *ultimo)` para la lista circular simple. Comprueba que funciona con 0, 1 y 3 nodos.

<details><summary>Ver solución</summary>

```c
#include <stdio.h>

typedef struct Nodo {
    int dato;
    struct Nodo *siguiente;
} Nodo;

size_t contar(const Nodo *ultimo) {
    if (ultimo == NULL) {
        return 0;
    }
    size_t n = 0;
    const Nodo *actual = ultimo;
    do {
        n++;
        actual = actual->siguiente;
    } while (actual != ultimo);
    return n;
}

int main(void) {
    Nodo uno = {1, &uno};
    Nodo c = {30, NULL};
    Nodo b = {20, &c};
    Nodo a = {10, &b};
    c.siguiente = &a;

    printf("%zu %zu %zu\n", contar(NULL), contar(&uno), contar(&c));
    return 0;
}
```

Salida:

```text
0 1 3
```

Para contar da igual en qué nodo se empiece. Los nodos de prueba son variables locales, así que no se liberan.

</details>

### Ejercicio 3: encuentra el error

Esta versión de `enganchar` rompe la lista. ¿Qué pasa al insertar entre A y B?

```c
void enganchar(Nodo *donde, Nodo *nuevo) {
    donde->siguiente = nuevo;
    nuevo->anterior = donde;
    nuevo->siguiente = donde->siguiente;
    donde->siguiente->anterior = nuevo;
}
```

<details><summary>Ver solución</summary>

La primera línea reemplaza el enlace de A a B antes de haberlo guardado. En la tercera, `donde->siguiente` ya es `nuevo`, así que el nodo nuevo se apunta a sí mismo. B y los que siguen dejan de ser accesibles avanzando, y un recorrido se queda girando en el nodo nuevo.

`donde->siguiente = nuevo` tiene que ser la última línea.

</details>

### Ejercicio 4: mover al frente

Escribe `void mover_al_frente(Lista *l, Nodo *nodo)`, que lleva un nodo al principio sin pedir ni liberar memoria. Es la operación que usan los programas que recuerdan los elementos usados más recientemente.

<details><summary>Ver solución</summary>

```c
void mover_al_frente(Lista *l, Nodo *nodo) {
    nodo->anterior->siguiente = nodo->siguiente;
    nodo->siguiente->anterior = nodo->anterior;
    enganchar(&l->centinela, nodo);
}
```

Se une a los vecinos y se engancha el mismo nodo después del centinela. Funciona también si el nodo ya era el primero o si es el único. El costo es `O(1)`.

</details>
