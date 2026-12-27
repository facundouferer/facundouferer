---
title: 'Procesamiento Secuencial de Archivos'
course: 'c'
slug: 'procesamiento-secuencial-de-archivos'
description: 'Procesa archivos más grandes que la memoria leyendo un registro por vez: lectura anticipada, filtros, corte de control y mezcla de archivos ordenados.'
order: 45
lang: 'es'
published: true
---

Un arreglo tiene que caber en la memoria. Un archivo, no: puede tener millones de registros y aun así procesarse con unas pocas variables, si se lee **un registro por vez**.

Esta lección no trae funciones nuevas de la biblioteca. Trae los algoritmos que ya conoces (recorrer una secuencia, corte de control, mezcla) aplicados a archivos. Con ellos se resuelve una gran parte de los problemas de procesamiento de datos.

## Objetivos

- Recorrer un archivo de registros con el esquema de **lectura anticipada**.
- Separar la lectura del algoritmo con una función que avisa si hay un registro.
- Filtrar un archivo y generar otro.
- Aplicar un corte de control a un archivo.
- Mezclar dos archivos ordenados en uno nuevo.
- Distinguir el final del archivo de un error de lectura.

**Requisitos previos:** `archivos` (`fopen`, `fread`, `fwrite`, `ferror`), `corte-de-control` y `apareo-y-mezcla`.

## Un archivo es una secuencia

Un archivo secuencial se parece a la entrada que leías con `getchar`: los datos pasan de a uno, en orden, y no sabes cuántos hay hasta que se terminan. En un arreglo puedes mirar `v[i]` todas las veces que quieras. En un archivo, cada lectura **consume** el registro y avanza.

| | Arreglo | Archivo secuencial |
| --- | --- | --- |
| Dónde está | en la memoria | en el disco |
| Cantidad | se conoce (`n`) | se descubre al llegar al final |
| Elemento actual | `v[i]` | el último registro leído, guardado en una variable |
| Avanzar | `i++` | leer otra vez |
| ¿Quedan datos? | `i < n` | ¿la última lectura tuvo éxito? |

Esta tabla es toda la traducción que necesitas para convertir un algoritmo de arreglos en uno de archivos.

## Lectura anticipada

El esquema es el mismo que usaste con los caracteres:

```text
hay ← leer(archivo, registro)
mientras hay
    tratar registro
    hay ← leer(archivo, registro)
```

Se lee **antes** de entrar al ciclo y otra vez **al final** de cada vuelta. Así, cuando se evalúa la condición, ya se sabe si hay un registro para tratar.

En C conviene escribir una función que lea un registro y devuelva si lo consiguió:

```c
bool leer_venta(FILE *archivo, struct venta *v) {
    return fread(v, sizeof *v, 1, archivo) == 1;
}
```

Con ella, el algoritmo no sabe si los datos son binarios o de texto. Si mañana el formato cambia, solo cambia esta función.

> **Error clásico:** `while (!feof(archivo))` no sirve como condición. `feof` se vuelve verdadero recién **después** de una lectura fallida, así que el último registro se procesaría dos veces. Pregunta siempre si la lectura tuvo éxito.

## Filtrar: un archivo de entrada y uno de salida

> A partir de `ventas.dat`, generar `grandes.dat` con las ventas de 500 o más.

Hay que tratar cada registro y, si cumple la condición, escribirlo en otro archivo. El original no se toca.

```c
#include <stdio.h>
#include <stdlib.h>

struct venta {
    int sucursal;
    int importe;
};

bool leer_venta(FILE *archivo, struct venta *v) {
    return fread(v, sizeof *v, 1, archivo) == 1;
}

/* crea el archivo de ejemplo */
bool crear(const char *ruta, const struct venta v[], size_t n) {
    FILE *archivo = fopen(ruta, "wb");
    if (archivo == NULL) {
        perror(ruta);
        return false;
    }
    bool ok = fwrite(v, sizeof v[0], n, archivo) == n;
    return fclose(archivo) == 0 && ok;
}

/* copia en destino las ventas de minimo o más; devuelve cuántas, o -1 si hay un error */
int filtrar(const char *origen, const char *destino, int minimo) {
    FILE *entrada = fopen(origen, "rb");
    if (entrada == NULL) {
        perror(origen);
        return -1;
    }
    FILE *salida = fopen(destino, "wb");
    if (salida == NULL) {
        perror(destino);
        fclose(entrada);
        return -1;
    }

    int copiadas = 0;
    bool ok = true;
    struct venta v;
    bool hay = leer_venta(entrada, &v);
    while (hay && ok) {
        if (v.importe >= minimo) {
            ok = fwrite(&v, sizeof v, 1, salida) == 1;
            copiadas++;
        }
        hay = leer_venta(entrada, &v);
    }

    if (ferror(entrada)) {
        ok = false;
    }
    fclose(entrada);
    if (fclose(salida) == EOF) {
        ok = false;
    }
    return ok ? copiadas : -1;
}

int main(void) {
    struct venta ventas[] = {{1, 500}, {1, 200}, {1, 300}, {2, 700}, {3, 100}, {3, 650}};

    if (!crear("ventas.dat", ventas, 6)) {
        return EXIT_FAILURE;
    }
    int copiadas = filtrar("ventas.dat", "grandes.dat", 500);
    if (copiadas < 0) {
        fprintf(stderr, "No se pudo filtrar\n");
        return EXIT_FAILURE;
    }
    printf("Ventas copiadas: %d\n", copiadas);
    return EXIT_SUCCESS;
}
```

Salida:

```text
Ventas copiadas: 3
```

En la memoria hay **una sola** venta por vez. El programa usaría lo mismo con seis registros que con seis millones.

Cuando el ciclo termina, `ferror` distingue los dos motivos posibles: se llegó al final, que es lo normal, o falló el disco. Si no lo compruebas, un archivo leído a medias parece un archivo corto.

## Corte de control sobre un archivo

> `ventas.dat` está ordenado por sucursal. Mostrar el total de cada una y el total general.

Toma el esquema de `corte-de-control` y aplica la tabla de traducción: `i < n` pasa a ser `hay`, `ventas[i]` pasa a ser `v` y `i++` pasa a ser otra lectura.

```text
hay ← leer(archivo, v)
mientras hay
    actual ← v.sucursal
    subtotal ← 0
    mientras hay y v.sucursal = actual
        subtotal ← subtotal + v.importe
        hay ← leer(archivo, v)
    mostrar actual, subtotal
```

```c
#include <stdio.h>
#include <stdlib.h>

struct venta {
    int sucursal;
    int importe;
};

bool leer_venta(FILE *archivo, struct venta *v) {
    return fread(v, sizeof *v, 1, archivo) == 1;
}

bool crear(const char *ruta, const struct venta v[], size_t n) {
    FILE *archivo = fopen(ruta, "wb");
    if (archivo == NULL) {
        perror(ruta);
        return false;
    }
    bool ok = fwrite(v, sizeof v[0], n, archivo) == n;
    return fclose(archivo) == 0 && ok;
}

int main(void) {
    struct venta ventas[] = {{1, 500}, {1, 200}, {1, 300}, {2, 700}, {3, 100}, {3, 650}};
    if (!crear("ventas.dat", ventas, 6)) {
        return EXIT_FAILURE;
    }

    FILE *archivo = fopen("ventas.dat", "rb");
    if (archivo == NULL) {
        perror("ventas.dat");
        return EXIT_FAILURE;
    }

    int total = 0;
    struct venta v;
    bool hay = leer_venta(archivo, &v);
    while (hay) {
        int actual = v.sucursal;
        int subtotal = 0;
        while (hay && v.sucursal == actual) {
            subtotal += v.importe;
            hay = leer_venta(archivo, &v);
        }
        printf("Sucursal %d: $%d\n", actual, subtotal);
        total += subtotal;
    }

    int estado = EXIT_SUCCESS;
    if (ferror(archivo)) {
        fprintf(stderr, "ventas.dat: error de lectura\n");
        estado = EXIT_FAILURE;
    } else {
        printf("Total: $%d\n", total);
    }
    fclose(archivo);
    return estado;
}
```

Salida:

```text
Sucursal 1: $1000
Sucursal 2: $700
Sucursal 3: $750
Total: $2450
```

Cuando el ciclo interno se detiene, `v` ya contiene la **primera venta de la sucursal siguiente**. No se pierde, porque el ciclo externo la usa para abrir el grupo nuevo. Por eso no se vuelve a leer antes de empezar un grupo.

## Mezclar dos archivos ordenados

> Cada sucursal envía sus ventas en un archivo ordenado por fecha. Juntar dos de ellos en uno solo, también ordenado.

La mezcla necesita **un registro de cada archivo** en la memoria y una variable `hay` para cada uno.

```c
#include <stdio.h>
#include <stdlib.h>

struct venta {
    int fecha;      /* AAAAMMDD: el orden numérico es el orden del calendario */
    int importe;
};

bool leer_venta(FILE *archivo, struct venta *v) {
    return fread(v, sizeof *v, 1, archivo) == 1;
}

bool crear(const char *ruta, const struct venta v[], size_t n) {
    FILE *archivo = fopen(ruta, "wb");
    if (archivo == NULL) {
        perror(ruta);
        return false;
    }
    bool ok = fwrite(v, sizeof v[0], n, archivo) == n;
    return fclose(archivo) == 0 && ok;
}

/* mezcla a y b, ordenados por fecha, en salida; devuelve false si hay un error */
bool mezclar(FILE *a, FILE *b, FILE *salida) {
    struct venta va;
    struct venta vb;
    bool hay_a = leer_venta(a, &va);
    bool hay_b = leer_venta(b, &vb);

    while (hay_a || hay_b) {
        /* sale la de a si b terminó o si la de a no es posterior */
        if (!hay_b || (hay_a && va.fecha <= vb.fecha)) {
            if (fwrite(&va, sizeof va, 1, salida) != 1) {
                return false;
            }
            hay_a = leer_venta(a, &va);
        } else {
            if (fwrite(&vb, sizeof vb, 1, salida) != 1) {
                return false;
            }
            hay_b = leer_venta(b, &vb);
        }
    }
    return !ferror(a) && !ferror(b);
}

int main(void) {
    struct venta norte[] = {{20260301, 100}, {20260304, 250}, {20260309, 80}};
    struct venta sur[] = {{20260302, 300}, {20260304, 120}};
    if (!crear("norte.dat", norte, 3) || !crear("sur.dat", sur, 2)) {
        return EXIT_FAILURE;
    }

    bool ok = false;
    FILE *a = fopen("norte.dat", "rb");
    FILE *b = fopen("sur.dat", "rb");
    FILE *todas = fopen("todas.dat", "w+b");
    if (a != NULL && b != NULL && todas != NULL) {
        ok = mezclar(a, b, todas);
        rewind(todas);                      /* volver al principio para leer */
        struct venta v;
        while (ok && leer_venta(todas, &v)) {
            printf("%d  $%d\n", v.fecha, v.importe);
        }
    }

    if (a != NULL) { fclose(a); }
    if (b != NULL) { fclose(b); }
    if (todas != NULL && fclose(todas) == EOF) { ok = false; }
    if (!ok) {
        fprintf(stderr, "No se pudo mezclar\n");
        return EXIT_FAILURE;
    }
    return EXIT_SUCCESS;
}
```

Salida:

```text
20260301  $100
20260302  $300
20260304  $250
20260304  $120
20260309  $80
```

La condición `!hay_b || (hay_a && va.fecha <= vb.fecha)` reemplaza a los ciclos finales: cuando un archivo termina, sale siempre el registro del otro. El orden protege la comparación, porque nunca se miran `va` o `vb` si no contienen un registro válido.

`rewind` vuelve al principio del archivo. Es necesaria al pasar de escribir a leer en el mismo `FILE *`.

## El costo

- **Tiempo:** cada registro se lee una vez. Filtrar o cortar es `O(n)`, y mezclar es `O(n + m)`.
- **Memoria:** uno o dos registros, `O(1)`, sin importar el tamaño de los archivos.

El disco es miles de veces más lento que la memoria. Por eso, en archivos importa sobre todo **cuántas veces se recorren**. Buscar cada registro de un archivo en otro, volviendo cada vez al principio, puede llevar horas; el apareo recorre cada uno una sola vez.

## Errores comunes

- **Usar `while (!feof(archivo))`.** El último registro se procesa dos veces.
- **Leer al principio del ciclo interno de un corte.** Se pierde el primer registro de cada grupo.
- **Usar el registro cuando `hay` es falso.** Contiene el dato anterior o basura.
- **Abrir la salida con el mismo nombre que la entrada.** `"wb"` borra el contenido antes de leerlo.
- **No comprobar `ferror` al terminar.** Una lectura interrumpida parece un archivo corto.
- **No comprobar `fclose` en la salida.** Los últimos registros pueden no haberse guardado.

## Resumen

- Un archivo secuencial se procesa con un registro en la memoria por cada archivo abierto.
- **Lectura anticipada:** leer antes del ciclo y al final de cada vuelta.
- Una función que devuelve si pudo leer separa el algoritmo del formato.
- Los algoritmos de arreglos se traducen cambiando `i < n` por `hay`, `v[i]` por el registro e `i++` por otra lectura.
- El corte de control y la mezcla funcionan igual, con las mismas condiciones de orden.
- Al terminar, se comprueba `ferror` en la entrada y `fclose` en la salida.

## Ejercicios prácticos

### Ejercicio 1: ¿cuántas veces?

Un archivo tiene 3 registros con los valores 10, 20 y 30. ¿Qué suma este fragmento? ¿Por qué?

```c
int suma = 0;
int x = 0;
while (!feof(archivo)) {
    fread(&x, sizeof x, 1, archivo);
    suma += x;
}
```

<details><summary>Ver solución</summary>

Suma 90 en lugar de 60. Después de leer el 30, `feof` todavía es falso. El ciclo da una vuelta más, `fread` falla sin modificar `x`, y el 30 se suma otra vez.

La versión correcta pregunta por la lectura:

```c
while (fread(&x, sizeof x, 1, archivo) == 1) {
    suma += x;
}
```

</details>

### Ejercicio 2: del texto al resumen

`notas.txt` tiene en cada línea una materia (entero) y una nota, ordenadas por materia. Muestra el promedio de cada materia. Escribe la lectura en una función aparte. El programa crea el archivo con `1 8`, `1 6`, `2 10`, `3 4` y `3 7`.

<details><summary>Ver solución</summary>

```c
#include <stdio.h>
#include <stdlib.h>

struct nota {
    int materia;
    int valor;
};

bool leer_nota(FILE *archivo, struct nota *n) {
    return fscanf(archivo, "%d %d", &n->materia, &n->valor) == 2;
}

int main(void) {
    FILE *archivo = fopen("notas.txt", "w+");
    if (archivo == NULL) {
        perror("notas.txt");
        return EXIT_FAILURE;
    }
    fputs("1 8\n1 6\n2 10\n3 4\n3 7\n", archivo);
    rewind(archivo);

    struct nota n;
    bool hay = leer_nota(archivo, &n);
    while (hay) {
        int actual = n.materia;
        int suma = 0;
        int cantidad = 0;
        while (hay && n.materia == actual) {
            suma += n.valor;
            cantidad++;
            hay = leer_nota(archivo, &n);
        }
        printf("Materia %d: %.2f\n", actual, (double)suma / cantidad);
    }

    fclose(archivo);
    return EXIT_SUCCESS;
}
```

Salida:

```text
Materia 1: 7.00
Materia 2: 10.00
Materia 3: 5.50
```

Es el mismo corte de control. Que el archivo sea de texto solo afecta a `leer_nota`.

</details>

### Ejercicio 3: comprobar el orden

El corte y la mezcla exigen archivos ordenados. Escribe `bool esta_ordenado(FILE *archivo)`, que recorre un archivo binario de `int` y devuelve si sus valores no decrecen. ¿Cuántos valores necesitas en la memoria?

<details><summary>Ver solución</summary>

```c
#include <stdio.h>
#include <stdlib.h>

bool esta_ordenado(FILE *archivo) {
    int anterior;
    int actual;
    if (fread(&anterior, sizeof anterior, 1, archivo) != 1) {
        return true;                 /* un archivo vacío está ordenado */
    }
    while (fread(&actual, sizeof actual, 1, archivo) == 1) {
        if (actual < anterior) {
            return false;
        }
        anterior = actual;
    }
    return true;
}

int main(void) {
    int datos[] = {3, 5, 5, 9, 7};
    FILE *archivo = fopen("datos.dat", "w+b");
    if (archivo == NULL || fwrite(datos, sizeof datos[0], 5, archivo) != 5) {
        perror("datos.dat");
        return EXIT_FAILURE;
    }
    rewind(archivo);
    printf("%s\n", esta_ordenado(archivo) ? "ordenado" : "desordenado");
    fclose(archivo);
    return EXIT_SUCCESS;
}
```

Salida:

```text
desordenado
```

Hacen falta dos: el anterior y el actual.

</details>

### Ejercicio 4: el grupo que falta

Un compañero escribió este corte de control. Con sucursales 1, 1, 2, 2, 3 muestra importes equivocados. Encuentra el error.

```c
struct venta v;
while (leer_venta(archivo, &v)) {
    int actual = v.sucursal;
    int subtotal = 0;
    bool hay = true;
    while (hay && v.sucursal == actual) {
        subtotal += v.importe;
        hay = leer_venta(archivo, &v);
    }
    printf("%d: %d\n", actual, subtotal);
}
```

<details><summary>Ver solución</summary>

La condición del ciclo externo **lee** otra venta. Al cerrar la sucursal 1, `v` ya tenía la primera venta de la 2, y esa lectura la reemplaza por la segunda: la primera se pierde. Con un solo registro en la sucursal 3, ese grupo directamente desaparece.

La lectura anticipada va una vez antes del ciclo externo, y la condición de los dos ciclos usa la misma variable `hay`.

</details>
