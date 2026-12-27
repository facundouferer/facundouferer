---
title: 'Ordenamiento Eficiente'
course: 'c'
slug: 'ordenamiento-eficiente'
description: 'Ordena con divide y vencerás: recursión sobre arreglos, merge sort a partir de la mezcla, quicksort con partición y por qué O(n log n) cambia lo que es posible.'
order: 30
lang: 'es'
published: true
---

Burbuja, selección e inserción son cómodos con cien elementos. Con un millón, sus `n * n / 2` comparaciones son **quinientos mil millones**. Hay algoritmos que resuelven el mismo problema con unas veinte millones.

La diferencia no está en una computadora mejor, sino en una idea que ya conoces: **divide y vencerás**. Esta lección la aplica a los arreglos con recursividad.

## Objetivos

- Escribir funciones recursivas que trabajan sobre un tramo de un arreglo.
- Explicar la estrategia de merge sort e implementarla con una mezcla.
- Explicar la partición de quicksort y seguirla a mano.
- Justificar de dónde sale `O(n log n)`.
- Reconocer el peor caso de quicksort y cómo hacerlo improbable.
- Elegir un método según memoria, estabilidad y datos.

**Requisitos previos:** `recursividad`, `ordenacion-de-arreglos`, `busqueda-en-arreglos` (complejidad) y `apareo-y-mezcla`.

## Recursión sobre un arreglo

En `recursividad`, cada llamada recibía un número más pequeño. Con un arreglo, cada llamada recibe un **tramo** más pequeño. El arreglo es siempre el mismo; lo que cambia son los límites.

Un tramo se describe con dos índices, `desde` y `hasta`. En esta lección `hasta` **no** se incluye: el tramo `[desde, hasta)` tiene `hasta - desde` elementos, y el arreglo completo es `[0, n)`.

```c
#include <stdio.h>

/* suma los elementos del tramo [desde, hasta) */
int sumar(const int v[], int desde, int hasta) {
    if (hasta - desde == 0) {
        return 0;                            /* caso base: tramo vacío */
    }
    if (hasta - desde == 1) {
        return v[desde];                     /* caso base: un elemento */
    }
    int medio = desde + (hasta - desde) / 2;
    return sumar(v, desde, medio) + sumar(v, medio, hasta);
}

int main(void) {
    int v[] = {4, 1, 7, 2, 6};
    printf("%d\n", sumar(v, 0, 5));
    return 0;
}
```

Salida:

```text
20
```

Para sumar, partir por la mitad no trae ninguna ventaja: un ciclo hace lo mismo con menos trabajo. Pero la forma de la función es la que necesitas para ordenar:

1. **Caso base:** un tramo de 0 o 1 elementos ya está resuelto.
2. **Dividir** el tramo en dos.
3. **Resolver** cada parte con la misma función.
4. **Combinar** los resultados.

## Merge sort: ordenar mezclando

¿Qué tiene de fácil un arreglo con sus dos mitades ordenadas? Que se termina con una **mezcla**, y la mezcla cuesta un solo recorrido. ¿Y cómo se ordenan las mitades? Con el mismo método.

```text
ordenar(v, desde, hasta)
    si el tramo tiene menos de 2 elementos
        terminar
    medio ← la mitad
    ordenar(v, desde, medio)
    ordenar(v, medio, hasta)
    mezclar las dos mitades
```

Con `{5, 2, 8, 1}`:

```text
dividir:   5 2 8 1
           5 2 | 8 1
           5 | 2 | 8 | 1

mezclar:   2 5 | 1 8
           1 2 5 8
```

Todo el orden se produce **al volver**: dividir no compara ni mueve nada. Cuando los tramos llegan a un elemento, ya están ordenados, y cada mezcla une dos tramos ordenados en uno mayor.

La mezcla no se puede hacer sobre el mismo arreglo sin pisar datos. Se usa un **arreglo auxiliar** y después se copia el resultado de vuelta.

```c
#include <stdio.h>

#define N 8

/* mezcla los tramos ordenados [desde, medio) y [medio, hasta) */
void mezclar(int v[], int aux[], int desde, int medio, int hasta) {
    int i = desde;
    int j = medio;

    for (int k = desde; k < hasta; k++) {
        if (j >= hasta || (i < medio && v[i] <= v[j])) {
            aux[k] = v[i];
            i++;
        } else {
            aux[k] = v[j];
            j++;
        }
    }
    for (int k = desde; k < hasta; k++) {
        v[k] = aux[k];
    }
}

/* ordena el tramo [desde, hasta); aux tiene al menos el tamaño de v */
void merge_sort(int v[], int aux[], int desde, int hasta) {
    if (hasta - desde < 2) {
        return;
    }
    int medio = desde + (hasta - desde) / 2;
    merge_sort(v, aux, desde, medio);
    merge_sort(v, aux, medio, hasta);
    mezclar(v, aux, desde, medio, hasta);
}

int main(void) {
    int v[N] = {5, 2, 8, 1, 9, 3, 7, 4};
    int aux[N];

    merge_sort(v, aux, 0, N);
    for (int i = 0; i < N; i++) {
        printf("%d ", v[i]);
    }
    printf("\n");
    return 0;
}
```

Salida:

```text
1 2 3 4 5 7 8 9 
```

`mezclar` es la función de `apareo-y-mezcla` con dos cambios. Los dos arreglos son ahora tramos vecinos de uno solo, y la condición de los restos está dentro del ciclo: sale el de la izquierda si la derecha se agotó, o si quedan de los dos y el de la izquierda no es mayor.

El `<=` conserva el orden de los iguales: merge sort es **estable**.

## De dónde sale O(n log n)

Dibuja las llamadas como niveles:

| Nivel | Tramos | Elementos que se mezclan |
| --- | --- | --- |
| 1 | 1 de 8 | 8 |
| 2 | 2 de 4 | 8 |
| 3 | 4 de 2 | 8 |

En cada nivel se mezclan **todos** los elementos una vez: `n` pasos. La cantidad de niveles es la cantidad de veces que se puede dividir `n` por 2 hasta llegar a 1: el `log n` de la búsqueda binaria. En total, `n * log n`.

| `n` | `n²` | `n log n` (aprox.) |
| --- | --- | --- |
| 100 | 10 000 | 700 |
| 10 000 | 100 000 000 | 130 000 |
| 1 000 000 | 1 000 000 000 000 | 20 000 000 |

Con cien elementos la diferencia casi no se nota. Con un millón, es la que hay entre menos de un segundo y varios minutos o incluso horas.

Merge sort hace lo mismo con cualquier entrada: `O(n log n)` en el mejor caso, en el promedio y en el peor. Su precio es el arreglo auxiliar, `O(n)` de memoria.

## Quicksort: ordenar repartiendo

Quicksort también divide, pero hace el trabajo **antes** de las llamadas y no después.

**Idea:** elige un elemento, el **pivote**. Reparte los demás: los menores a la izquierda, los otros a la derecha. El pivote quedó en su **lugar definitivo**. Falta ordenar cada lado, con el mismo método. No hay nada que combinar.

```text
ordenar(v, desde, hasta)
    si el tramo tiene menos de 2 elementos
        terminar
    p ← partir(v, desde, hasta)     (el pivote queda en p)
    ordenar(v, desde, p)
    ordenar(v, p + 1, hasta)
```

### La partición

Se toma como pivote el último elemento. Un índice `limite` marca dónde termina la zona de los menores, y otro recorre el tramo. Cada vez que aparece un menor, se intercambia con el que está en `limite` y la zona crece.

Con `{5, 2, 8, 1, 9, 4}`, el pivote es 4:

| `i` | `v[i]` | ¿Menor que 4? | Arreglo | `limite` |
| --- | --- | --- | --- | --- |
| 0 | 5 | no | 5 2 8 1 9 4 | 0 |
| 1 | 2 | sí: se intercambia con el 5 | 2 5 8 1 9 4 | 1 |
| 2 | 8 | no | 2 5 8 1 9 4 | 1 |
| 3 | 1 | sí: se intercambia con el 5 | 2 1 8 5 9 4 | 2 |
| 4 | 9 | no | 2 1 8 5 9 4 | 2 |
| fin | | se lleva el pivote a `limite` | 2 1 **4** 5 9 8 | 2 |

El 4 está en la posición 2 y no se mueve más. A su izquierda quedaron el 2 y el 1; a su derecha, el 5, el 9 y el 8.

```c
#include <stdio.h>

void intercambiar(int v[], int i, int j) {
    int aux = v[i];
    v[i] = v[j];
    v[j] = aux;
}

/* reparte [desde, hasta) alrededor del pivote y devuelve su posición final */
int partir(int v[], int desde, int hasta) {
    int medio = desde + (hasta - desde) / 2;
    intercambiar(v, medio, hasta - 1);        /* pivote: el del medio, llevado al final */

    int pivote = v[hasta - 1];
    int limite = desde;                       /* [desde, limite) son menores */
    for (int i = desde; i < hasta - 1; i++) {
        if (v[i] < pivote) {
            intercambiar(v, i, limite);
            limite++;
        }
    }
    intercambiar(v, limite, hasta - 1);
    return limite;
}

void quicksort(int v[], int desde, int hasta) {
    if (hasta - desde < 2) {
        return;
    }
    int p = partir(v, desde, hasta);
    quicksort(v, desde, p);
    quicksort(v, p + 1, hasta);
}

int main(void) {
    int v[] = {5, 2, 8, 1, 9, 3, 7, 4};
    int n = sizeof v / sizeof v[0];

    quicksort(v, 0, n);
    for (int i = 0; i < n; i++) {
        printf("%d ", v[i]);
    }
    printf("\n");
    return 0;
}
```

Salida:

```text
1 2 3 4 5 7 8 9 
```

Las llamadas excluyen a `p`. Es indispensable: si una de ellas incluyera al pivote, un tramo podría no achicarse nunca y la recursión sería infinita.

### El peor caso

Si el pivote queda cerca del medio, los tramos se dividen por la mitad y el costo es `O(n log n)`. Si resulta ser siempre el menor o el mayor, un lado queda vacío y el otro pierde un solo elemento. Hay `n` niveles en lugar de `log n`, y el costo es `O(n²)`.

Con el **último** elemento como pivote, eso pasa justamente con un arreglo **ya ordenado**, que es muy común. Por eso el programa toma el del **medio** y lo lleva al final antes de repartir. El peor caso sigue existiendo, por ejemplo con todos los elementos iguales, pero deja de aparecer con los datos ordenados.

## ¿Cuál conviene?

| | Inserción | Merge sort | Quicksort |
| --- | --- | --- | --- |
| Mejor caso | `O(n)` | `O(n log n)` | `O(n log n)` |
| Promedio | `O(n²)` | `O(n log n)` | `O(n log n)` |
| Peor caso | `O(n²)` | `O(n log n)` | `O(n²)` |
| Memoria extra | `O(1)` | `O(n)` | la pila: `O(log n)` en promedio |
| Estable | sí | sí | no |

- **Pocos elementos o casi ordenados:** inserción.
- **Hace falta estabilidad o un tiempo garantizado:** merge sort.
- **Uso general en memoria:** quicksort suele ser el más rápido en la práctica, porque trabaja sobre el mismo arreglo.

Muchas bibliotecas combinan los métodos: dividen como merge sort o quicksort y, cuando el tramo es pequeño, terminan con inserción.

La estándar de C ofrece `qsort`, que ordena cualquier tipo de datos. La verás en `biblioteca-estandar-y-errores`. En un programa real usarás esa función; aquí el objetivo es entender qué hay detrás.

## Errores comunes

- **Olvidar el caso base de un elemento.** La recursión no termina.
- **Mezclar los convenios.** Si `hasta` no se incluye, la llamada inicial es `(v, 0, n)`, no `(v, 0, n - 1)`.
- **Incluir el pivote en una de las llamadas.** Puede no terminar.
- **Calcular el medio con `(desde + hasta) / 2`.** Con índices muy grandes, la suma puede desbordar.
- **No copiar el auxiliar de vuelta** en merge sort. El arreglo original no cambia.
- **Usar quicksort cuando el orden de los iguales importa.** No es estable.

## Resumen

- Una función recursiva sobre un arreglo recibe los límites del tramo que le toca.
- **Merge sort** divide por la mitad, ordena cada una y mezcla. El trabajo se hace al volver.
- **Quicksort** reparte alrededor de un pivote, que queda en su lugar, y ordena cada lado. El trabajo se hace antes de las llamadas.
- `O(n log n)` son `log n` niveles con `n` pasos en cada uno.
- Merge sort es estable y tiene tiempo garantizado, pero necesita memoria extra. Quicksort no la necesita, pero su peor caso es `O(n²)`.

## Ejercicios prácticos

### Ejercicio 1: máximo recursivo

Escribe `int maximo(const int v[], int desde, int hasta)` con divide y vencerás, para un tramo con al menos un elemento. ¿Cuántas comparaciones hace con 8 elementos? ¿Es mejor que un ciclo?

<details><summary>Ver solución</summary>

```c
#include <stdio.h>

int maximo(const int v[], int desde, int hasta) {
    if (hasta - desde == 1) {
        return v[desde];
    }
    int medio = desde + (hasta - desde) / 2;
    int izquierda = maximo(v, desde, medio);
    int derecha = maximo(v, medio, hasta);
    return izquierda > derecha ? izquierda : derecha;
}

int main(void) {
    int v[] = {3, 9, 2, 11, 5, 8, 1, 7};
    printf("%d\n", maximo(v, 0, 8));
    return 0;
}
```

Salida:

```text
11
```

Hace 7 comparaciones, una por cada combinación, igual que un ciclo. No es mejor: agrega el costo de las llamadas. Divide y vencerás ayuda cuando combinar las partes ahorra trabajo, como en el ordenamiento.

</details>

### Ejercicio 2: sigue las mezclas

Escribe los tramos que produce merge sort con `{6, 3, 5, 1}` y el resultado de cada mezcla. ¿Cuántas comparaciones entre elementos hace?

<details><summary>Ver solución</summary>

- Divide en `6 3` y `5 1`, y después en tramos de un elemento.
- Mezcla `6` y `3`: `3 6` (1 comparación).
- Mezcla `5` y `1`: `1 5` (1 comparación).
- Mezcla `3 6` y `1 5`: compara 3 con 1, 3 con 5, 6 con 5, y copia el 6 (3 comparaciones). Resultado: `1 3 5 6`.

En total, 5 comparaciones. Selección haría 6.

</details>

### Ejercicio 3: sigue una partición

Aplica la partición de la lección, tomando como pivote el último elemento, a `{7, 3, 9, 2, 6}`. ¿Cómo queda el arreglo y en qué posición está el pivote?

<details><summary>Ver solución</summary>

| `i` | `v[i]` | Arreglo | `limite` |
| --- | --- | --- | --- |
| 0 | 7 | 7 3 9 2 6 | 0 |
| 1 | 3 | 3 7 9 2 6 | 1 |
| 2 | 9 | 3 7 9 2 6 | 1 |
| 3 | 2 | 3 2 9 7 6 | 2 |
| fin | | 3 2 **6** 7 9 | 2 |

El 6 queda en la posición 2, que es la que le corresponde en el arreglo ordenado.

</details>

### Ejercicio 4: combinar dos métodos

Modifica merge sort para que los tramos de menos de 16 elementos se ordenen por inserción. Pruébalo con 50 números generados con `v[i] = (i * 37) % 50` y comprueba que el resultado está ordenado.

<details><summary>Ver solución</summary>

```c
#include <stdbool.h>
#include <stdio.h>

#define N 50
#define CORTE 16

void insercion(int v[], int desde, int hasta) {
    for (int i = desde + 1; i < hasta; i++) {
        int actual = v[i];
        int j = i - 1;
        while (j >= desde && v[j] > actual) {
            v[j + 1] = v[j];
            j--;
        }
        v[j + 1] = actual;
    }
}

void mezclar(int v[], int aux[], int desde, int medio, int hasta) {
    int i = desde;
    int j = medio;
    for (int k = desde; k < hasta; k++) {
        if (j >= hasta || (i < medio && v[i] <= v[j])) {
            aux[k] = v[i];
            i++;
        } else {
            aux[k] = v[j];
            j++;
        }
    }
    for (int k = desde; k < hasta; k++) {
        v[k] = aux[k];
    }
}

void ordenar(int v[], int aux[], int desde, int hasta) {
    if (hasta - desde < CORTE) {
        insercion(v, desde, hasta);
        return;
    }
    int medio = desde + (hasta - desde) / 2;
    ordenar(v, aux, desde, medio);
    ordenar(v, aux, medio, hasta);
    mezclar(v, aux, desde, medio, hasta);
}

int main(void) {
    int v[N];
    int aux[N];
    for (int i = 0; i < N; i++) {
        v[i] = (i * 37) % 50;
    }
    ordenar(v, aux, 0, N);

    bool ordenado = true;
    for (int i = 1; i < N; i++) {
        if (v[i - 1] > v[i]) {
            ordenado = false;
        }
    }
    printf("%s: %d ... %d\n", ordenado ? "ordenado" : "desordenado", v[0], v[N - 1]);
    return 0;
}
```

Salida:

```text
ordenado: 0 ... 49
```

La función de inserción respeta los límites del tramo: compara `j >= desde` y no `j >= 0`. El caso base ahora resuelve el tramo en lugar de no hacer nada.

</details>
