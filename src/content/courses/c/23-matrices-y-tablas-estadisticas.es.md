---
title: 'Matrices y Tablas Estadísticas'
course: 'c'
slug: 'matrices-y-tablas-estadisticas'
description: 'Resuelve problemas con matrices: totales por fila y columna, máximos, diagonales, transpuesta y tablas que clasifican y cuentan datos por dos categorías.'
order: 23
lang: 'es'
published: true
---

¿Cuántos estudiantes de cada carrera eligieron cada turno? ¿Qué sucursal vendió más en cada mes? Cuando un dato se clasifica por **dos** criterios a la vez, la respuesta es una tabla. En C, una tabla es una matriz.

En la lección anterior recorriste una matriz y sumaste sus columnas. Aquí verás los problemas que aparecen una y otra vez con matrices, y cómo convertir una lista de datos sueltos en una tabla estadística.

## Objetivos

- Elegir qué índice queda fijo y cuál avanza según la pregunta.
- Calcular totales por fila, por columna y general en un solo recorrido.
- Encontrar el máximo de cada fila y el de toda la matriz.
- Recorrer las diagonales y transponer una matriz.
- Clasificar datos usando sus valores como índices.
- Interpretar una tabla: totales marginales y porcentajes.

**Requisitos previos:** `arreglos-unidimensionales-y-multidimensionales`, `operaciones-con-arreglos` y `modularizacion-subprogramas-y-funciones`.

## Qué queda fijo y qué avanza

Todos los recorridos de una matriz `m[f][c]` se deciden con una pregunta: ¿qué índice queda fijo?

| Quiero recorrer | Fijo | Avanza |
| --- | --- | --- |
| la fila 2 | `f = 2` | `c` |
| la columna 1 | `c = 1` | `f` |
| toda la matriz, por filas | — | `f` en el ciclo externo, `c` en el interno |
| toda la matriz, por columnas | — | `c` en el ciclo externo, `f` en el interno |

El índice del ciclo **externo** es el que da nombre al resultado. Para un total por fila, el externo recorre filas. Para un total por columna, recorre columnas.

## Totales por fila, por columna y general

> Una empresa registra las ventas de 3 sucursales en 4 trimestres. Mostrar la tabla con el total de cada sucursal, el de cada trimestre y el general.

Se puede recorrer la matriz tres veces, una por pregunta. También alcanza con **una**: cada venta pertenece a una fila, a una columna y al total, así que se suma en tres lugares.

```text
poner en 0 total_fila[], total_columna[] y total
para f desde 0 hasta FILAS - 1
    para c desde 0 hasta COLUMNAS - 1
        total_fila[f] ← total_fila[f] + m[f][c]
        total_columna[c] ← total_columna[c] + m[f][c]
        total ← total + m[f][c]
```

`total_fila` tiene un lugar por fila y `total_columna`, uno por columna. Son **arreglos de acumuladores**: muchos totales que se calculan al mismo tiempo.

```c
#include <stdio.h>

#define FILAS 3
#define COLUMNAS 4

int main(void) {
    int ventas[FILAS][COLUMNAS] = {
        {5, 3, 8, 2},
        {4, 6, 1, 7},
        {9, 0, 3, 5},
    };
    int total_fila[FILAS] = {0};
    int total_columna[COLUMNAS] = {0};
    int total = 0;

    for (int f = 0; f < FILAS; f++) {
        for (int c = 0; c < COLUMNAS; c++) {
            total_fila[f] += ventas[f][c];
            total_columna[c] += ventas[f][c];
            total += ventas[f][c];
        }
    }

    for (int f = 0; f < FILAS; f++) {
        for (int c = 0; c < COLUMNAS; c++) {
            printf("%4d", ventas[f][c]);
        }
        printf(" |%4d\n", total_fila[f]);
    }
    printf("-----------------+----\n");
    for (int c = 0; c < COLUMNAS; c++) {
        printf("%4d", total_columna[c]);
    }
    printf(" |%4d\n", total);
    return 0;
}
```

Salida:

```text
   5   3   8   2 |  18
   4   6   1   7 |  18
   9   0   3   5 |  17
-----------------+----
  18   9  12  14 |  53
```

Un control gratis: la suma de los totales de las filas y la de los totales de las columnas tienen que dar lo mismo. Aquí, 18 + 18 + 17 y 18 + 9 + 12 + 14 dan 53.

## Máximos: uno por fila o uno solo

*¿Cuál fue el mejor trimestre de cada sucursal?* pide un máximo **por fila**. *¿Cuál fue la mejor venta de todas?* pide **uno solo**. La diferencia está en dónde se inicializa:

```c
#include <stdio.h>

#define FILAS 3
#define COLUMNAS 4

/* devuelve la columna del mayor valor de la fila */
int columna_del_maximo(const int m[][COLUMNAS], int fila) {
    int mejor = 0;
    for (int c = 1; c < COLUMNAS; c++) {
        if (m[fila][c] > m[fila][mejor]) {
            mejor = c;
        }
    }
    return mejor;
}

int main(void) {
    const int ventas[FILAS][COLUMNAS] = {
        {5, 3, 8, 2},
        {4, 6, 1, 7},
        {9, 0, 3, 5},
    };
    int mejor_f = 0;
    int mejor_c = 0;

    for (int f = 0; f < FILAS; f++) {
        int c = columna_del_maximo(ventas, f);
        printf("Sucursal %d: trimestre %d (%d)\n", f + 1, c + 1, ventas[f][c]);
        if (ventas[f][c] > ventas[mejor_f][mejor_c]) {
            mejor_f = f;
            mejor_c = c;
        }
    }
    printf("Mejor venta: sucursal %d, trimestre %d\n", mejor_f + 1, mejor_c + 1);
    return 0;
}
```

Salida:

```text
Sucursal 1: trimestre 3 (8)
Sucursal 2: trimestre 4 (7)
Sucursal 3: trimestre 1 (9)
Mejor venta: sucursal 3, trimestre 1
```

La función guarda **dónde** está el máximo y no solo cuánto vale. Con la posición se obtiene el valor, pero no al revés.

El programa resuelve el máximo general comparando los máximos de las filas: es un problema grande resuelto con las respuestas de los pequeños.

## Diagonales de una matriz cuadrada

Una matriz **cuadrada** tiene la misma cantidad de filas y de columnas. Sus dos diagonales se reconocen por la relación entre los índices, con `N` filas:

| | c=0 | c=1 | c=2 | c=3 |
| --- | --- | --- | --- | --- |
| **f=0** | **P** | | | *S* |
| **f=1** | | **P** | *S* | |
| **f=2** | | *S* | **P** | |
| **f=3** | *S* | | | **P** |

- **Principal** (P): la fila es igual a la columna, `m[i][i]`.
- **Secundaria** (S): la fila y la columna suman `N - 1`, `m[i][N - 1 - i]`.

Por eso **basta un ciclo**. Recorrer toda la matriz y preguntar `if (f == c)` da el mismo resultado, pero hace `N * N` vueltas para usar `N` elementos.

Los elementos con `c > f` están por **encima** de la diagonal principal, y los que tienen `c < f`, por **debajo**.

```c
#include <stdio.h>

#define N 4

int main(void) {
    int m[N][N] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12},
        {13, 14, 15, 16},
    };
    int principal = 0;
    int secundaria = 0;
    int encima = 0;

    for (int i = 0; i < N; i++) {
        principal += m[i][i];
        secundaria += m[i][N - 1 - i];
    }
    for (int f = 0; f < N; f++) {
        for (int c = f + 1; c < N; c++) {     /* solo las columnas a la derecha de f */
            encima += m[f][c];
        }
    }
    printf("Principal: %d\nSecundaria: %d\nEncima: %d\n", principal, secundaria, encima);
    return 0;
}
```

Salida:

```text
Principal: 34
Secundaria: 34
Encima: 36
```

## Transponer: cambiar filas por columnas

La **transpuesta** de una matriz tiene en la fila `f` lo que la original tiene en la columna `f`. El elemento `m[f][c]` pasa a `t[c][f]`, y una matriz de 2 × 3 se convierte en una de 3 × 2.

```c
#include <stdio.h>

int main(void) {
    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int t[3][2];

    for (int f = 0; f < 2; f++) {
        for (int c = 0; c < 3; c++) {
            t[c][f] = m[f][c];
        }
    }
    for (int f = 0; f < 3; f++) {
        for (int c = 0; c < 2; c++) {
            printf("%3d", t[f][c]);
        }
        printf("\n");
    }
    return 0;
}
```

Salida:

```text
  1  4
  2  5
  3  6
```

Una matriz cuadrada se puede transponer **sobre sí misma**, intercambiando cada elemento con su simétrico. Hay que recorrer solo un lado de la diagonal: si recorrieras toda la matriz, cada par se intercambiaría dos veces y quedaría como al principio.

```c
for (int f = 0; f < N; f++) {
    for (int c = f + 1; c < N; c++) {
        int aux = m[f][c];
        m[f][c] = m[c][f];
        m[c][f] = aux;
    }
}
```

## Contar por categoría

Hasta ahora la tabla ya venía dada. En las encuestas y los registros, lo que hay es una **lista de respuestas**, y la tabla hay que construirla.

Empecemos con un solo criterio:

> Se tienen las respuestas de una encuesta, cada una de 1 a 5. Contar cuántas hay de cada valor.

Se podrían escribir cinco contadores y cinco `if`. Pero la respuesta es un número pequeño, y un número pequeño puede ser un **índice**: la respuesta 4 suma uno en `cantidad[4]`.

```c
int cantidad[6] = {0};          /* se usan las posiciones 1 a 5 */
for (int i = 0; i < n; i++) {
    cantidad[respuestas[i]]++;
}
```

No hay ningún `if`. El dato dice por sí mismo dónde contarse.

**El riesgo:** si aparece un 9, el programa escribe fuera del arreglo. Un dato que se usa como índice se **valida antes**, siempre.

## Tablas de doble entrada

Con dos criterios, cada dato señala una fila y una columna:

> Cada inscripción tiene una carrera (0 a 2) y un turno (0 mañana, 1 tarde, 2 noche). Mostrar cuántas hay de cada combinación, el total de cada carrera y qué porcentaje de cada carrera eligió la noche.

```text
poner la tabla en 0
para cada inscripción
    si la carrera y el turno son válidos
        tabla[carrera][turno] ← tabla[carrera][turno] + 1
    si no
        invalidas ← invalidas + 1
```

```c
#include <stdio.h>

#define CARRERAS 3
#define TURNOS 3

int main(void) {
    int carrera[] = {0, 1, 0, 2, 1, 0, 1, 1, 2, 0, 1, 7};
    int turno[]   = {2, 0, 2, 1, 2, 0, 0, 2, 1, 2, 1, 0};
    int n = sizeof carrera / sizeof carrera[0];

    int tabla[CARRERAS][TURNOS] = {0};
    int invalidas = 0;

    /* 1. clasificar */
    for (int i = 0; i < n; i++) {
        int f = carrera[i];
        int c = turno[i];
        if (f >= 0 && f < CARRERAS && c >= 0 && c < TURNOS) {
            tabla[f][c]++;
        } else {
            invalidas++;
        }
    }

    /* 2. resumir y mostrar */
    printf("Carrera   Man.  Tar.  Noc.  Total  %% noche\n");
    for (int f = 0; f < CARRERAS; f++) {
        int total = 0;
        printf("%7d", f);
        for (int c = 0; c < TURNOS; c++) {
            printf("%6d", tabla[f][c]);
            total += tabla[f][c];
        }
        double noche = total > 0 ? 100.0 * tabla[f][2] / total : 0.0;
        printf("%7d%9.1f\n", total, noche);
    }
    printf("Inválidas: %d\n", invalidas);
    return 0;
}
```

Salida:

```text
Carrera   Man.  Tar.  Noc.  Total  % noche
      0     1     0     3      4     75.0
      1     2     1     2      5     40.0
      2     0     2     0      2      0.0
Inválidas: 1
```

El programa tiene dos partes que conviene no mezclar. La primera recorre los **datos** y llena la tabla. La segunda recorre la **tabla** y responde preguntas. Si mañana hay un millón de inscripciones, la segunda parte no cambia ni tarda más.

Los totales de cada fila y de cada columna se llaman **totales marginales**, porque se escriben en los márgenes. Al calcular un porcentaje, pregúntate siempre **sobre qué total**: "el 75 % de la carrera 0 eligió la noche" usa el total de la fila. "El 60 % de los que eligieron la noche son de la carrera 0" usaría el de la columna.

## El costo

Recorrer una matriz de `F` filas y `C` columnas cuesta `O(F * C)`. Una diagonal cuesta `O(N)`. Clasificar `n` datos cuesta `O(n)`, sin importar cuántas categorías haya: cada dato va directo a su lugar.

## Errores comunes

- **Invertir los índices.** `m[c][f]` en una matriz que no es cuadrada lee fuera de lugar.
- **Inicializar el acumulador en el lugar equivocado.** Un total por fila se pone en 0 al empezar cada fila.
- **Empezar el máximo en 0.** Con valores negativos da un resultado que no está en la matriz. Empieza con un elemento de la propia fila.
- **Usar un dato como índice sin validarlo.** Es una escritura fuera del arreglo.
- **No poner la tabla en cero.** Los contadores empiezan con basura.
- **Transponer sobre sí misma recorriendo toda la matriz.** Queda igual que antes.
- **Calcular porcentajes con división entera** o sin comprobar que el total no sea 0.

## Resumen

- La pregunta decide qué índice queda fijo y cuál avanza.
- Los arreglos de acumuladores calculan todos los totales en un solo recorrido.
- Para un máximo conviene guardar la posición.
- En una matriz cuadrada, la diagonal principal es `m[i][i]` y la secundaria, `m[i][N - 1 - i]`.
- Transponer es llevar `m[f][c]` a `t[c][f]`.
- Para clasificar, el dato **es** el índice, después de validarlo.
- Una tabla estadística se construye en una etapa y se analiza en otra.

## Ejercicios prácticos

### Ejercicio 1: seguir los índices

Con `m = {{2, 7, 1}, {4, 0, 9}, {3, 5, 6}}`, ¿qué valen estas expresiones? a) `m[1][2]`, b) la suma de la diagonal principal, c) la suma de la secundaria, d) la suma de la columna 0.

<details><summary>Ver solución</summary>

- a) 9: fila 1, columna 2.
- b) 2 + 0 + 6 = 8.
- c) 1 + 0 + 3 = 4.
- d) 2 + 4 + 3 = 9.

</details>

### Ejercicio 2: ¿es simétrica?

Una matriz cuadrada es simétrica si es igual a su transpuesta. Escribe una función que lo compruebe sin construir la transpuesta y sin comparar dos veces el mismo par.

<details><summary>Ver solución</summary>

```c
#include <stdbool.h>
#include <stdio.h>

#define N 3

bool es_simetrica(const int m[][N]) {
    for (int f = 0; f < N; f++) {
        for (int c = f + 1; c < N; c++) {
            if (m[f][c] != m[c][f]) {
                return false;
            }
        }
    }
    return true;
}

int main(void) {
    const int a[N][N] = {{1, 2, 3}, {2, 5, 6}, {3, 6, 9}};
    const int b[N][N] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    printf("%s\n", es_simetrica(a) ? "simétrica" : "no simétrica");
    printf("%s\n", es_simetrica(b) ? "simétrica" : "no simétrica");
    return 0;
}
```

Salida:

```text
simétrica
no simétrica
```

La diagonal no hace falta mirarla: cada elemento es su propio simétrico.

</details>

### Ejercicio 3: la mejor columna

Dada la matriz de ventas de la lección, informa el trimestre con mayor total. Usa un solo ciclo para buscar el máximo.

<details><summary>Ver solución</summary>

```c
#include <stdio.h>

#define FILAS 3
#define COLUMNAS 4

int main(void) {
    int ventas[FILAS][COLUMNAS] = {{5, 3, 8, 2}, {4, 6, 1, 7}, {9, 0, 3, 5}};
    int total[COLUMNAS] = {0};

    for (int f = 0; f < FILAS; f++) {
        for (int c = 0; c < COLUMNAS; c++) {
            total[c] += ventas[f][c];
        }
    }
    int mejor = 0;
    for (int c = 1; c < COLUMNAS; c++) {
        if (total[c] > total[mejor]) {
            mejor = c;
        }
    }
    printf("Trimestre %d: %d\n", mejor + 1, total[mejor]);
    return 0;
}
```

Salida:

```text
Trimestre 1: 18
```

Una vez calculados los totales, el problema se convirtió en el máximo de un arreglo.

</details>

### Ejercicio 4: tabla por franjas

Se tienen las edades y el nivel (1 a 3) de los alumnos de un curso. Construye una tabla de nivel por franja de edad: hasta 17, de 18 a 25, y 26 o más. Usa las edades `{16, 19, 22, 30, 17, 45, 18, 25}` y los niveles `{1, 1, 2, 3, 2, 3, 1, 2}`.

<details><summary>Ver solución</summary>

```c
#include <stdio.h>

#define NIVELES 3
#define FRANJAS 3

int franja(int edad) {
    if (edad <= 17) {
        return 0;
    }
    return edad <= 25 ? 1 : 2;
}

int main(void) {
    int edad[] = {16, 19, 22, 30, 17, 45, 18, 25};
    int nivel[] = {1, 1, 2, 3, 2, 3, 1, 2};
    int n = sizeof edad / sizeof edad[0];
    int tabla[NIVELES][FRANJAS] = {0};

    for (int i = 0; i < n; i++) {
        if (nivel[i] >= 1 && nivel[i] <= NIVELES) {
            tabla[nivel[i] - 1][franja(edad[i])]++;
        }
    }
    for (int f = 0; f < NIVELES; f++) {
        printf("Nivel %d:", f + 1);
        for (int c = 0; c < FRANJAS; c++) {
            printf("%3d", tabla[f][c]);
        }
        printf("\n");
    }
    return 0;
}
```

Salida:

```text
Nivel 1:  1  2  0
Nivel 2:  1  2  0
Nivel 3:  0  0  2
```

La edad no sirve directamente como índice, porque interesa la franja. Una función convierte el dato en su categoría. El nivel empieza en 1, así que se le resta 1.

</details>
