---
title: 'Apareo y Mezcla'
course: 'c'
slug: 'apareo-y-mezcla'
description: 'Recorre dos secuencias ordenadas al mismo tiempo: mézclalas en una sola, encuentra coincidencias y diferencias, y trata claves repetidas y secuencias que terminan antes.'
order: 29
lang: 'es'
published: true
---

Tienes dos listas ordenadas: los inscriptos a una materia y los que pagaron la cuota. ¿Quién debe? ¿Quién pagó sin inscribirse? Puedes buscar cada inscripto en toda la otra lista, o puedes poner un dedo en cada una y bajar por las dos **a la vez**.

La segunda idea se llama **apareo**. Su variante más conocida, la **mezcla** (en inglés, *merge*), junta dos secuencias ordenadas en una sola que también queda ordenada.

## Objetivos

- Recorrer dos secuencias ordenadas con un índice para cada una.
- Mezclar dos arreglos ordenados en uno solo.
- Distinguir los tres casos del apareo: solo en la primera, solo en la segunda y en ambas.
- Procesar lo que queda cuando una secuencia termina antes.
- Aparear cuando una clave se repite en una de las secuencias.
- Comparar el costo del apareo con el de buscar elemento por elemento.

**Requisitos previos:** `corte-de-control`, `ordenacion-de-arreglos`, `busqueda-en-arreglos` (complejidad) y `concepto-de-estructuras`.

## Mezclar dos arreglos ordenados

> Dados `a = {2, 5, 8, 12}` y `b = {3, 5, 9}`, ambos ordenados de menor a mayor, construir `c` con todos los elementos, también ordenado.

**La observación clave:** como los dos están ordenados, el menor de todos los elementos que quedan es el primero de `a` o el primero de `b`. No hace falta mirar nada más.

**Estrategia:** un índice en cada arreglo. Se comparan los dos elementos señalados, se copia el menor y se avanza **solo** en el arreglo del que se copió.

```text
i ← 0, j ← 0, k ← 0
mientras i < n y j < m
    si a[i] <= b[j]
        c[k] ← a[i], i ← i + 1
    si no
        c[k] ← b[j], j ← j + 1
    k ← k + 1
copiar lo que quede de a
copiar lo que quede de b
```

Prueba de escritorio:

| `a[i]` | `b[j]` | Se copia | Avanza | `c` |
| --- | --- | --- | --- | --- |
| 2 | 3 | 2 | `i` | 2 |
| 5 | 3 | 3 | `j` | 2 3 |
| 5 | 5 | 5 (de `a`) | `i` | 2 3 5 |
| 8 | 5 | 5 (de `b`) | `j` | 2 3 5 5 |
| 8 | 9 | 8 | `i` | 2 3 5 5 8 |
| 12 | 9 | 9 | `j` | 2 3 5 5 8 9 |
| 12 | (fin) | 12 | `i` | 2 3 5 5 8 9 12 |

En la última fila `b` ya terminó. Lo que queda de `a` se copia sin comparar: ya está ordenado y es mayor que todo lo copiado.

```c
#include <stdio.h>

/* c debe tener lugar para n + m elementos */
void mezclar(const int a[], int n, const int b[], int m, int c[]) {
    int i = 0;
    int j = 0;
    int k = 0;

    while (i < n && j < m) {
        if (a[i] <= b[j]) {
            c[k] = a[i];
            i++;
        } else {
            c[k] = b[j];
            j++;
        }
        k++;
    }
    while (i < n) {          /* quedó algo en a */
        c[k] = a[i];
        i++;
        k++;
    }
    while (j < m) {          /* quedó algo en b */
        c[k] = b[j];
        j++;
        k++;
    }
}

int main(void) {
    int a[] = {2, 5, 8, 12};
    int b[] = {3, 5, 9};
    int c[7];

    mezclar(a, 4, b, 3, c);
    for (int k = 0; k < 7; k++) {
        printf("%d ", c[k]);
    }
    printf("\n");
    return 0;
}
```

Salida:

```text
2 3 5 5 8 9 12 
```

De los dos ciclos finales se ejecuta **solo uno**: el primer ciclo termina cuando se agota alguno de los dos arreglos. No hace falta averiguar cuál, porque la condición del otro será falsa desde el principio.

El `<=` hace que, ante un empate, salga primero el elemento de `a`. Así la mezcla es **estable**, la propiedad que viste con los ordenamientos.

## Aparear: comparar dos listas por su clave

Mezclar es copiar. En un **apareo** interesa la relación entre los elementos de las dos secuencias.

> Se tienen los legajos de los inscriptos y los de quienes pagaron la cuota, ambos ordenados y sin repetidos. Informar quién está al día, quién debe y qué pagos no corresponden a un inscripto.

Al comparar los legajos señalados hay tres casos:

| Comparación | Significado | Acción | Avanza |
| --- | --- | --- | --- |
| `inscripto < pago` | el inscripto no está entre los pagos | debe | inscriptos |
| `inscripto > pago` | el pago no tiene inscripto | informar | pagos |
| `inscripto = pago` | están los dos | al día | **ambos** |

El primer caso merece una explicación. ¿Cómo sabemos que un inscripto con legajo 103 no pagó, si no miramos todos los pagos? Porque el pago señalado es 105 y la lista está ordenada: los que siguen son mayores todavía. Si 103 no apareció, ya no va a aparecer.

```c
#include <stdio.h>

void informar(const int inscriptos[], int n, const int pagos[], int m) {
    int i = 0;
    int j = 0;

    while (i < n && j < m) {
        if (inscriptos[i] < pagos[j]) {
            printf("%d debe la cuota\n", inscriptos[i]);
            i++;
        } else if (inscriptos[i] > pagos[j]) {
            printf("%d pagó sin inscribirse\n", pagos[j]);
            j++;
        } else {
            printf("%d está al día\n", inscriptos[i]);
            i++;
            j++;
        }
    }
    while (i < n) {
        printf("%d debe la cuota\n", inscriptos[i]);
        i++;
    }
    while (j < m) {
        printf("%d pagó sin inscribirse\n", pagos[j]);
        j++;
    }
}

int main(void) {
    int inscriptos[] = {101, 103, 105, 108, 110};
    int pagos[] = {101, 105, 106, 108};

    informar(inscriptos, 5, pagos, 4);
    return 0;
}
```

Salida:

```text
101 está al día
103 debe la cuota
105 está al día
106 pagó sin inscribirse
108 está al día
110 debe la cuota
```

En los ciclos finales, cada resto se trata como en su caso del ciclo principal. Si ya no quedan pagos, todos los inscriptos que faltan deben la cuota.

## Una clave alta para no repetir código

En el programa anterior, los ciclos finales repiten dos de los casos. Hay una forma de evitarlo: cuando una secuencia termina, se hace de cuenta que su clave es **mayor que cualquier otra**. La otra secuencia siempre será menor y se procesará hasta el final.

```c
#include <limits.h>
#include <stdio.h>

/* devuelve la clave de la posición i, o INT_MAX si la secuencia terminó */
int clave(const int v[], int n, int i) {
    return i < n ? v[i] : INT_MAX;
}

int main(void) {
    int inscriptos[] = {101, 103, 105, 108, 110};
    int pagos[] = {101, 105, 106, 108};
    int n = 5;
    int m = 4;
    int i = 0;
    int j = 0;

    while (i < n || j < m) {
        int a = clave(inscriptos, n, i);
        int b = clave(pagos, m, j);

        if (a < b) {
            printf("%d debe la cuota\n", a);
            i++;
        } else if (a > b) {
            printf("%d pagó sin inscribirse\n", b);
            j++;
        } else {
            printf("%d está al día\n", a);
            i++;
            j++;
        }
    }
    return 0;
}
```

La salida es la misma. Fíjate en que la condición cambió de `&&` a `||`: ahora se sigue mientras quede algo en **cualquiera** de las dos. A cambio, ninguna clave real puede valer `INT_MAX`.

Las dos formas son correctas. La segunda conviene cuando el tratamiento de cada caso es largo.

## Claves repetidas: una cuenta, varios movimientos

> Se tienen las cuentas de un banco, ordenadas por número y sin repetidos, y los movimientos del día, ordenados por número de cuenta. Una cuenta puede tener **varios** movimientos, o ninguno. Actualizar los saldos e informar los movimientos de cuentas inexistentes.

Si al coincidir avanzaras en las dos listas, el segundo movimiento de una cuenta se quedaría sin su cuenta. La solución combina dos esquemas: por cada cuenta, un **corte de control** sobre sus movimientos.

```text
j ← 0
para cada cuenta
    mientras queden movimientos y su número < número de la cuenta
        informar movimiento sin cuenta, avanzar j
    mientras queden movimientos y su número = número de la cuenta
        actualizar el saldo, avanzar j
informar los movimientos que queden
```

```c
#include <stdio.h>

struct cuenta {
    int numero;
    int saldo;
};

struct movimiento {
    int numero;
    int importe;
};

void aplicar(struct cuenta cuentas[], int n, const struct movimiento movs[], int m) {
    int j = 0;

    for (int i = 0; i < n; i++) {
        while (j < m && movs[j].numero < cuentas[i].numero) {
            printf("Sin cuenta: %d ($%d)\n", movs[j].numero, movs[j].importe);
            j++;
        }
        while (j < m && movs[j].numero == cuentas[i].numero) {
            cuentas[i].saldo = cuentas[i].saldo + movs[j].importe;
            j++;
        }
    }
    while (j < m) {
        printf("Sin cuenta: %d ($%d)\n", movs[j].numero, movs[j].importe);
        j++;
    }
}

int main(void) {
    struct cuenta cuentas[] = {{10, 1000}, {20, 500}, {30, 0}};
    struct movimiento movs[] = {{10, 200}, {10, -300}, {15, 50}, {30, 900}, {40, 70}};

    aplicar(cuentas, 3, movs, 5);
    for (int i = 0; i < 3; i++) {
        printf("Cuenta %d: $%d\n", cuentas[i].numero, cuentas[i].saldo);
    }
    return 0;
}
```

Salida:

```text
Sin cuenta: 15 ($50)
Sin cuenta: 40 ($70)
Cuenta 10: $900
Cuenta 20: $500
Cuenta 30: $900
```

La cuenta 20 no tiene movimientos: ninguno de los dos ciclos internos avanza y conserva su saldo. Este problema, con archivos en lugar de arreglos, es la actualización de un archivo maestro. Lo verás en `actualizacion-de-archivos-maestros`.

## El costo

Con `n` inscriptos y `m` pagos:

| Método | Comparaciones | Con 10 000 y 10 000 |
| --- | --- | --- |
| Buscar cada inscripto con búsqueda lineal | hasta `n * m` | hasta 100 000 000 |
| Apareo | a lo sumo unas `n + m` vueltas | unas 20 000 |

En cada vuelta avanza al menos un índice y ninguno retrocede: el apareo es `O(n + m)`. La mezcla cuesta lo mismo y necesita, además, un arreglo de `n + m` lugares para el resultado.

La condición es que las dos secuencias estén ordenadas **por la misma clave y en el mismo sentido**.

## Errores comunes

- **Usarlo con secuencias sin ordenar.** El algoritmo termina, pero informa cosas falsas.
- **Avanzar en las dos secuencias cuando las claves son distintas.** Se saltean elementos.
- **Olvidar los restos.** Los últimos elementos de la secuencia más larga desaparecen.
- **Usar `||` sin una clave alta.** Se lee fuera del arreglo que ya terminó.
- **Avanzar en ambas al coincidir cuando hay repetidos.** Los movimientos siguientes parecen no tener cuenta.
- **Reservar poco lugar para el resultado.** La mezcla necesita `n + m` posiciones.

## Resumen

- El apareo recorre dos secuencias ordenadas con un índice para cada una.
- Se comparan las claves señaladas y se avanza en la **menor**; si son iguales, según el problema, en ambas.
- La **mezcla** copia siempre el menor y produce una secuencia ordenada.
- Al agotarse una secuencia, hay que procesar lo que queda de la otra.
- Una **clave alta** (`INT_MAX`) permite tratar los restos en el mismo ciclo.
- Con claves repetidas en una secuencia, se agrega un corte de control.
- Su costo es `O(n + m)`.

## Ejercicios prácticos

### Ejercicio 1: haz la prueba de escritorio

Mezcla a mano `{1, 4, 6}` y `{2, 3, 4, 9, 11}`. ¿Cuántas comparaciones entre elementos hace el algoritmo? ¿Qué elementos se copian sin comparar?

<details><summary>Ver solución</summary>

Resultado: `1 2 3 4 4 6 9 11`.

| `a[i]` | `b[j]` | Se copia |
| --- | --- | --- |
| 1 | 2 | 1 |
| 4 | 2 | 2 |
| 4 | 3 | 3 |
| 4 | 4 | 4 (de `a`) |
| 6 | 4 | 4 (de `b`) |
| 6 | 9 | 6 |

Son 6 comparaciones. El 9 y el 11 se copian sin comparar, porque `a` ya terminó.

</details>

### Ejercicio 2: elementos en común

Escribe una función que reciba dos arreglos ordenados y sin repetidos y muestre los elementos que están en **ambos** (la intersección). Con `{1, 3, 5, 7, 9}` y `{3, 4, 5, 9, 10}` debe mostrar `3 5 9`. ¿Hacen falta los ciclos finales?

<details><summary>Ver solución</summary>

```c
#include <stdio.h>

void mostrar_comunes(const int a[], int n, const int b[], int m) {
    int i = 0;
    int j = 0;

    while (i < n && j < m) {
        if (a[i] < b[j]) {
            i++;
        } else if (a[i] > b[j]) {
            j++;
        } else {
            printf("%d ", a[i]);
            i++;
            j++;
        }
    }
    printf("\n");
}

int main(void) {
    int a[] = {1, 3, 5, 7, 9};
    int b[] = {3, 4, 5, 9, 10};

    mostrar_comunes(a, 5, b, 5);
    return 0;
}
```

Salida:

```text
3 5 9 
```

No hacen falta: cuando una secuencia termina, lo que queda en la otra no puede estar en ambas.

</details>

### Ejercicio 3: unión sin repetidos

Construye un arreglo ordenado con los elementos que están en `a`, en `b` o en ambos, **una sola vez** cada uno. Los dos arreglos están ordenados y no tienen repetidos. La función devuelve cuántos elementos quedaron.

<details><summary>Ver solución</summary>

```c
#include <stdio.h>

int unir(const int a[], int n, const int b[], int m, int c[]) {
    int i = 0;
    int j = 0;
    int k = 0;

    while (i < n && j < m) {
        if (a[i] < b[j]) {
            c[k] = a[i];
            i++;
        } else if (a[i] > b[j]) {
            c[k] = b[j];
            j++;
        } else {
            c[k] = a[i];     /* está en los dos: se copia una vez */
            i++;
            j++;
        }
        k++;
    }
    while (i < n) {
        c[k] = a[i];
        i++;
        k++;
    }
    while (j < m) {
        c[k] = b[j];
        j++;
        k++;
    }
    return k;
}

int main(void) {
    int a[] = {1, 4, 6, 8};
    int b[] = {4, 5, 8, 9, 12};
    int c[9];

    int total = unir(a, 4, b, 5, c);
    for (int k = 0; k < total; k++) {
        printf("%d ", c[k]);
    }
    printf("(%d elementos)\n", total);
    return 0;
}
```

Salida:

```text
1 4 5 6 8 9 12 (7 elementos)
```

`c` tiene lugar para 9 porque, en el peor caso, no hay ningún elemento en común.

</details>

### Ejercicio 4: encontrar el error

Este fragmento debería mostrar los legajos que están en `a` y no en `b`. Pruébalo a mano con `a = {1, 2, 3}` y `b = {2}`.

```c
int i = 0;
int j = 0;
while (i < n && j < m) {
    if (a[i] < b[j]) {
        printf("%d\n", a[i]);
        i++;
    } else if (a[i] == b[j]) {
        i++;
        j++;
    } else {
        j++;
    }
}
```

<details><summary>Ver solución</summary>

Muestra solo `1`. Después de aparear el 2, `b` termina y el ciclo acaba sin mirar el 3, que también está solo en `a`. Falta tratar el resto:

```c
while (i < n) {
    printf("%d\n", a[i]);
    i++;
}
```

El resto de `b` no hace falta, porque el enunciado no pregunta por él.

</details>
