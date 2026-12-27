---
title: 'Corte de Control'
course: 'c'
slug: 'corte-de-control'
description: 'Procesa datos agrupados por una clave: detecta dónde termina cada grupo, calcula subtotales y totales, y resuelve problemas con uno y dos niveles de corte.'
order: 28
lang: 'es'
published: true
---

Un listado de ventas con el subtotal de cada sucursal, un resumen de la tarjeta con el gasto de cada mes, un padrón con la cantidad de inscriptos por carrera. Todos esos informes tienen la misma forma: los datos vienen **agrupados** y hay que hacer algo cada vez que termina un grupo.

El algoritmo que los resuelve se llama **corte de control**. Es uno de los esquemas clásicos de la programación, y lo vas a reconocer en muchos enunciados distintos.

## Objetivos

- Reconocer un problema de corte de control a partir de su enunciado.
- Identificar la **clave** que forma los grupos.
- Escribir el esquema con dos ciclos que comparten el índice.
- Calcular subtotales por grupo y totales generales.
- Extender el esquema a dos niveles de corte.
- Comprobar que el último grupo se procesa.

**Requisitos previos:** `programacion-esquematica-y-sentencias-anidadas`, `concepto-de-estructuras` (arreglos de estructuras) y `ordenacion-de-arreglos`.

## El problema

> Una empresa registra sus ventas: número de sucursal, número de vendedor e importe. Las ventas están ordenadas por sucursal. Mostrar cada sucursal con la cantidad de ventas y el importe total, y al final el total de la empresa.

| Sucursal | Vendedor | Importe |
| --- | --- | --- |
| 1 | 10 | 500 |
| 1 | 10 | 200 |
| 1 | 11 | 300 |
| 2 | 20 | 700 |
| 3 | 30 | 100 |
| 3 | 31 | 400 |
| 3 | 31 | 250 |

**Datos:** las ventas. **Resultados:** una línea por sucursal y un total general. **Restricciones:** las ventas vienen ordenadas por sucursal; no se sabe cuántas sucursales hay ni cuántas ventas tiene cada una.

Resuélvelo a mano con un dedo sobre la tabla. Bajas por las filas y vas sumando. Cuando el número de sucursal **cambia**, anotas el subtotal, vuelves a cero y sigues. Ese cambio es el **corte**, y el dato que miras para detectarlo es la **clave**.

## La condición indispensable: datos agrupados

El corte de control funciona porque todas las ventas de una sucursal están **juntas**. Si estuvieran mezcladas (1, 2, 1, 3, 2), cada cambio de número parecería un grupo nuevo y la sucursal 1 aparecería dos veces.

Por eso, lo primero que hay que preguntarle al enunciado es: *¿los datos vienen ordenados por la clave?* Si no es así, hay que ordenarlos antes.

## Estrategia: un ciclo por grupo, otro dentro del grupo

El problema se divide en dos:

1. **recorrer los grupos**: mientras queden ventas, procesar una sucursal
2. **recorrer un grupo**: mientras queden ventas **y sigan siendo de la misma sucursal**, acumular

```text
total ← 0
i ← 0
mientras i < n
    actual ← ventas[i].sucursal
    subtotal ← 0
    mientras i < n y ventas[i].sucursal = actual
        subtotal ← subtotal + ventas[i].importe
        i ← i + 1
    mostrar actual, subtotal
    total ← total + subtotal
mostrar total
```

Lee el esquema con atención, porque cada línea está donde tiene que estar:

- **Antes del ciclo externo** se inicializa lo que vale para todo el informe: `total`.
- **Al empezar cada grupo** se guarda la clave y se inicializa lo que vale para ese grupo: `subtotal`.
- **En el ciclo interno** se acumula y se avanza.
- **Al terminar el grupo** se muestra el subtotal y se suma al total.

Los dos ciclos usan **el mismo índice** `i`. El interno avanza por el arreglo y el externo continúa donde el interno se detuvo. El externo nunca hace `i ← i + 1` por su cuenta: si lo hiciera, saltaría la primera venta de cada grupo.

## Prueba de escritorio

| `i` | `sucursal` | `actual` | ¿Sigue el grupo? | `subtotal` | `total` |
| --- | --- | --- | --- | --- | --- |
| 0 | 1 | 1 | sí | 500 | 0 |
| 1 | 1 | 1 | sí | 700 | 0 |
| 2 | 1 | 1 | sí | 1000 | 0 |
| 3 | 2 | 1 | **no: corte** | 1000 | 1000 |
| 3 | 2 | 2 | sí | 700 | 1000 |
| 4 | 3 | 2 | **no: corte** | 700 | 1700 |
| 4 | 3 | 3 | sí | 100 | 1700 |
| 5 | 3 | 3 | sí | 500 | 1700 |
| 6 | 3 | 3 | sí | 750 | 1700 |
| 7 | (fin) | 3 | **no: no quedan ventas** | 750 | 2450 |

La posición 3 aparece dos veces: primero provoca el corte de la sucursal 1 y después abre la sucursal 2. Se **mira** dos veces, pero se **suma** una sola.

La última fila es la que más errores causa. El grupo final no termina porque cambie la clave, sino porque **se acaban los datos**. La condición `i < n` del ciclo interno se ocupa de ese caso.

## El programa en C

```c
#include <stdio.h>

struct venta {
    int sucursal;
    int vendedor;
    int importe;
};

void informar_por_sucursal(const struct venta ventas[], int n) {
    int total = 0;
    int i = 0;

    while (i < n) {
        int actual = ventas[i].sucursal;
        int cantidad = 0;
        int subtotal = 0;

        while (i < n && ventas[i].sucursal == actual) {
            cantidad++;
            subtotal = subtotal + ventas[i].importe;
            i++;
        }

        printf("Sucursal %d: %d ventas, $%d\n", actual, cantidad, subtotal);
        total = total + subtotal;
    }

    printf("Total: $%d\n", total);
}

int main(void) {
    struct venta ventas[] = {
        {1, 10, 500}, {1, 10, 200}, {1, 11, 300},
        {2, 20, 700},
        {3, 30, 100}, {3, 31, 400}, {3, 31, 250},
    };
    int n = sizeof ventas / sizeof ventas[0];

    informar_por_sucursal(ventas, n);
    return 0;
}
```

Salida:

```text
Sucursal 1: 3 ventas, $1000
Sucursal 2: 1 ventas, $700
Sucursal 3: 3 ventas, $750
Total: $2450
```

En la condición `i < n && ventas[i].sucursal == actual`, el **orden importa**. Gracias al cortocircuito de `&&`, cuando `i` llega a `n` no se lee `ventas[n]`, que está fuera del arreglo.

## Dos niveles de corte

> Ahora se pide también el subtotal de cada **vendedor** dentro de su sucursal. Las ventas están ordenadas por sucursal y, dentro de cada sucursal, por vendedor.

Hay dos claves: una **mayor** (la sucursal) y una **menor** (el vendedor). La estrategia es la misma, aplicada una vez más: dentro de cada sucursal hay grupos de vendedores.

```text
mientras queden ventas
    iniciar la sucursal
    mientras queden ventas y sea la misma sucursal
        iniciar el vendedor
        mientras queden ventas y sea la misma sucursal y el mismo vendedor
            acumular y avanzar
        cerrar el vendedor
    cerrar la sucursal
cerrar el informe
```

Hay un ciclo por nivel, más el que recorre todo. Cada uno **repite las condiciones de los de afuera** y agrega la suya.

¿Por qué hace falta preguntar por la sucursal en el ciclo del vendedor? Porque dos sucursales podrían tener el mismo número de vendedor en ventas vecinas. Si solo se mirara el vendedor, las ventas de las dos se sumarían juntas.

```c
#include <stdio.h>

struct venta {
    int sucursal;
    int vendedor;
    int importe;
};

int main(void) {
    struct venta ventas[] = {
        {1, 10, 500}, {1, 10, 200}, {1, 11, 300},
        {2, 11, 700},
        {3, 30, 100}, {3, 31, 400}, {3, 31, 250},
    };
    int n = sizeof ventas / sizeof ventas[0];
    int total = 0;
    int i = 0;

    while (i < n) {
        int sucursal = ventas[i].sucursal;
        int total_sucursal = 0;
        printf("Sucursal %d\n", sucursal);

        while (i < n && ventas[i].sucursal == sucursal) {
            int vendedor = ventas[i].vendedor;
            int total_vendedor = 0;

            while (i < n && ventas[i].sucursal == sucursal && ventas[i].vendedor == vendedor) {
                total_vendedor = total_vendedor + ventas[i].importe;
                i++;
            }

            printf("  Vendedor %d: $%d\n", vendedor, total_vendedor);
            total_sucursal = total_sucursal + total_vendedor;
        }

        printf("  Subtotal: $%d\n", total_sucursal);
        total = total + total_sucursal;
    }

    printf("Total: $%d\n", total);
    return 0;
}
```

Salida:

```text
Sucursal 1
  Vendedor 10: $700
  Vendedor 11: $300
  Subtotal: $1000
Sucursal 2
  Vendedor 11: $700
  Subtotal: $700
Sucursal 3
  Vendedor 30: $100
  Vendedor 31: $650
  Subtotal: $750
Total: $2450
```

En estos datos, el vendedor 11 cierra la sucursal 1 y abre la 2: es justo el caso que hace falta comprobar.

Observa cómo suben los valores. El ciclo interno suma importes, el del medio suma **subtotales de vendedores** y el externo suma **subtotales de sucursales**. Cada importe se suma una vez en su nivel y después sube resumido.

## Preguntas sobre los grupos

Muchos enunciados piden algo sobre los grupos y no sobre las ventas: *¿qué sucursal vendió más?* La respuesta se calcula **al cerrar cada grupo**, cuando el subtotal ya está completo:

```c
#include <stdio.h>

struct venta {
    int sucursal;
    int vendedor;
    int importe;
};

int main(void) {
    struct venta ventas[] = {
        {1, 10, 500}, {1, 10, 200}, {2, 20, 900}, {3, 30, 100}, {3, 31, 400},
    };
    int n = sizeof ventas / sizeof ventas[0];
    int mejor_sucursal = 0;
    int mejor_importe = -1;
    int i = 0;

    while (i < n) {
        int actual = ventas[i].sucursal;
        int subtotal = 0;
        while (i < n && ventas[i].sucursal == actual) {
            subtotal = subtotal + ventas[i].importe;
            i++;
        }
        if (subtotal > mejor_importe) {
            mejor_importe = subtotal;
            mejor_sucursal = actual;
        }
    }

    if (n > 0) {
        printf("Mejor sucursal: %d ($%d)\n", mejor_sucursal, mejor_importe);
    }
    return 0;
}
```

Salida:

```text
Mejor sucursal: 2 ($900)
```

Comparar dentro del ciclo interno sería un error: se compararían subtotales a medio sumar.

Para decidir dónde va cada acción, pregúntate **de qué habla**: de una venta (ciclo interno), de un grupo (al abrirlo o cerrarlo) o de todo el informe (antes o después de los ciclos).

## El costo

Aunque hay ciclos anidados, el algoritmo **no es** `O(n²)`. El índice solo avanza y cada venta se procesa una vez: es `O(n)`, con uno, dos o tres niveles. La memoria extra son unas pocas variables.

Si los datos no vienen ordenados, hay que sumar el costo de ordenarlos, que con los métodos de la lección anterior es `O(n²)`. En `ordenamiento-eficiente` verás cómo bajarlo.

## Errores comunes

- **Aplicarlo a datos sin agrupar.** Un mismo grupo aparece varias veces. Ordena primero por la clave.
- **Inicializar el subtotal fuera del ciclo externo.** Cada grupo arrastra lo acumulado por los anteriores.
- **Olvidar `i < n` en un ciclo interno.** El último grupo lee fuera del arreglo.
- **Poner `i < n` después** de `ventas[i].sucursal == actual`. La lectura inválida ya ocurrió.
- **Avanzar `i` en el ciclo externo.** Se pierde la primera venta de cada grupo.
- **Comparar con `ventas[i - 1]` sin cuidado.** Con `i` igual a 0 no hay anterior.
- **En dos niveles, controlar solo la clave menor.** Se mezclan grupos de distinta clave mayor.

## Resumen

- El corte de control procesa datos **agrupados por una clave** y actúa cuando la clave cambia.
- Exige que los datos estén ordenados, o al menos agrupados, por esa clave.
- Usa un ciclo por grupo y otro dentro del grupo, que comparten el índice.
- Lo del grupo se inicializa al abrirlo y se informa al cerrarlo.
- Cada nivel más agrega un ciclo que repite las condiciones de los externos.
- El último grupo termina porque se acaban los datos.
- Su costo es `O(n)`.

## Ejercicios prácticos

### Ejercicio 1: haz la prueba de escritorio

Con las claves `{4, 4, 7, 7, 7, 9}` y los importes `{10, 20, 5, 5, 5, 40}`, ¿qué muestra el primer programa? ¿Cuántas veces se evalúa la condición del ciclo externo?

<details><summary>Ver solución</summary>

```text
Sucursal 4: 2 ventas, $30
Sucursal 7: 3 ventas, $15
Sucursal 9: 1 ventas, $40
Total: $85
```

La condición externa se evalúa 4 veces: tres verdaderas, una por grupo, y una falsa al final.

</details>

### Ejercicio 2: promedio por materia

Dado un arreglo de notas ordenado por materia (`struct nota { int materia; int valor; }`), muestra el promedio de cada materia con dos decimales y cuántas materias hay. Usa `{1,8}, {1,6}, {2,10}, {3,4}, {3,7}, {3,7}`.

<details><summary>Ver solución</summary>

```c
#include <stdio.h>

struct nota {
    int materia;
    int valor;
};

int main(void) {
    struct nota notas[] = {{1, 8}, {1, 6}, {2, 10}, {3, 4}, {3, 7}, {3, 7}};
    int n = sizeof notas / sizeof notas[0];
    int materias = 0;
    int i = 0;

    while (i < n) {
        int actual = notas[i].materia;
        int suma = 0;
        int cantidad = 0;
        while (i < n && notas[i].materia == actual) {
            suma = suma + notas[i].valor;
            cantidad++;
            i++;
        }
        printf("Materia %d: %.2f\n", actual, (double) suma / cantidad);
        materias++;
    }

    printf("Materias: %d\n", materias);
    return 0;
}
```

Salida:

```text
Materia 1: 7.00
Materia 2: 10.00
Materia 3: 6.00
Materias: 3
```

`cantidad` nunca es 0: el grupo se abre porque existe al menos una nota.

</details>

### Ejercicio 3: encontrar los errores

Este fragmento tiene dos errores. ¿Qué muestra o qué provoca cada uno?

```c
int i = 0;
int subtotal = 0;
while (i < n) {
    int actual = ventas[i].sucursal;
    while (ventas[i].sucursal == actual) {
        subtotal = subtotal + ventas[i].importe;
        i++;
    }
    printf("%d: %d\n", actual, subtotal);
}
```

<details><summary>Ver solución</summary>

1. `subtotal` se inicializa una sola vez. Con las ventas de la lección mostraría 1000, 1700 y 2450: los importes se acumulan de un grupo al siguiente. Tiene que valer 0 al empezar cada grupo.
2. Falta `i < n` en el ciclo interno. En el último grupo se lee fuera del arreglo, que es comportamiento indefinido.

</details>

### Ejercicio 4: la racha más larga

Dado un arreglo de enteros, informa el valor que aparece más veces **seguidas** y cuántas. Con `{2, 2, 5, 5, 5, 2, 9, 9}` debe mostrar `5 aparece 3 veces seguidas`. ¿Hace falta ordenar los datos?

<details><summary>Ver solución</summary>

```c
#include <stdio.h>

int main(void) {
    int v[] = {2, 2, 5, 5, 5, 2, 9, 9};
    int n = sizeof v / sizeof v[0];
    int mejor_valor = 0;
    int mejor_largo = 0;
    int i = 0;

    while (i < n) {
        int actual = v[i];
        int largo = 0;
        while (i < n && v[i] == actual) {
            largo++;
            i++;
        }
        if (largo > mejor_largo) {
            mejor_largo = largo;
            mejor_valor = actual;
        }
    }

    printf("%d aparece %d veces seguidas\n", mejor_valor, mejor_largo);
    return 0;
}
```

Salida:

```text
5 aparece 3 veces seguidas
```

No hay que ordenar. Aquí un grupo es una racha de valores vecinos iguales, y el 2 forma dos rachas distintas. Ordenar cambiaría el problema.

</details>
