---
title: 'Archivos Indexados'
course: 'c'
slug: 'archivos-indexados'
description: 'Llega directamente a un registro de un archivo a partir de su clave: acceso directo, índice en memoria, búsqueda binaria, altas, bajas y reconstrucción del índice.'
order: 47
lang: 'es'
published: true
---

Para encontrar un tema en un libro no lees todas las páginas. Vas al **índice**, buscas la palabra, que está en orden alfabético, y saltas a la página que indica.

Con los archivos se hace lo mismo. Un archivo de datos puede tener un millón de registros grandes, y un índice pequeño dice en qué posición está cada uno.

## Objetivos

- Llegar a un registro por su posición con **acceso directo**.
- Explicar qué guarda un índice y por qué es rápido.
- Construir un índice recorriendo el archivo de datos.
- Buscar una clave con búsqueda binaria en el índice y leer un solo registro.
- Mantener el índice al agregar y dar de baja registros.
- Guardar el índice en disco y reconstruirlo cuando haga falta.

**Requisitos previos:** `archivos` (`fseek`, `ftell`), `busqueda-en-arreglos`, `memoria-dinamica`, `biblioteca-estandar-y-errores` (`qsort`, `bsearch`) y `actualizacion-de-archivos-maestros`.

## Acceso directo por posición

Si todos los registros tienen el mismo tamaño, el registro número `i` empieza en el byte `i * sizeof(registro)`. No hace falta leer los anteriores:

```c
/* lee el registro de esa posición (la primera es la 0) */
bool leer_en(FILE *archivo, long posicion, struct alumno *a) {
    return fseek(archivo, posicion * (long)sizeof *a, SEEK_SET) == 0
           && fread(a, sizeof *a, 1, archivo) == 1;
}
```

Leer el registro 900 000 cuesta lo mismo que leer el primero. El problema es que nadie pregunta por "el registro 4": se pregunta por **el alumno con legajo 5120**. Falta algo que traduzca una clave en una posición.

## Qué es un índice

Un **índice** es una tabla con un par por cada registro: la **clave** y la **posición** en el archivo de datos. La tabla está ordenada por clave.

| Archivo de datos | | | | Índice | |
| --- | --- | --- | --- | --- | --- |
| **posición** | **legajo** | **nombre** | | **legajo** | **posición** |
| 0 | 5310 | Ana | | 5120 | 2 |
| 1 | 5200 | Luis | | 5200 | 1 |
| 2 | 5120 | Marta | | 5310 | 0 |
| 3 | 5405 | Pedro | | 5405 | 3 |

Observa dos cosas:

- Los datos **no están ordenados**: quedan en el orden en que se cargaron. El orden lo aporta el índice.
- El índice es mucho más pequeño que los datos. Una entrada ocupa unos pocos bytes, aunque cada alumno tenga dirección, teléfono y foto. Por eso suele caber en la memoria.

Para buscar el legajo 5120: búsqueda binaria en el índice, que da la posición 2, y **una sola lectura** del archivo de datos.

## Construir el índice

Se recorre el archivo una vez, se guarda la clave y la posición de cada registro, y se ordena la tabla.

```text
posicion ← 0
hay ← leer(datos, a)
mientras hay
    si a está activo
        agregar (a.legajo, posicion) al índice
    posicion ← posicion + 1
    hay ← leer(datos, a)
ordenar el índice por legajo
```

La posición avanza **siempre**, también con los registros dados de baja: siguen ocupando su lugar en el archivo.

## El programa completo

```c
#include <stdio.h>
#include <stdlib.h>

struct alumno {
    int legajo;
    char nombre[20];
    bool activo;
};

struct entrada {
    int legajo;
    long posicion;
};

struct indice {
    struct entrada *entradas;   /* ordenadas por legajo */
    size_t cantidad;
};

int comparar(const void *a, const void *b) {
    const struct entrada *x = a;
    const struct entrada *y = b;
    return (x->legajo > y->legajo) - (x->legajo < y->legajo);
}

/* recorre datos y arma el índice; el llamador libera idx->entradas */
bool construir(FILE *datos, struct indice *idx) {
    struct alumno a;
    long posicion = 0;
    idx->entradas = NULL;
    idx->cantidad = 0;

    rewind(datos);
    while (fread(&a, sizeof a, 1, datos) == 1) {
        if (a.activo) {
            struct entrada *mas = realloc(idx->entradas, (idx->cantidad + 1) * sizeof *mas);
            if (mas == NULL) {
                free(idx->entradas);
                idx->entradas = NULL;
                idx->cantidad = 0;
                return false;
            }
            idx->entradas = mas;
            idx->entradas[idx->cantidad] = (struct entrada){a.legajo, posicion};
            idx->cantidad++;
        }
        posicion++;
    }
    if (idx->cantidad > 0) {
        qsort(idx->entradas, idx->cantidad, sizeof idx->entradas[0], comparar);
    }
    return !ferror(datos);
}

/* devuelve la posición del legajo en el archivo de datos, o -1 si no está */
long buscar(const struct indice *idx, int legajo) {
    struct entrada clave = {legajo, 0};
    if (idx->cantidad == 0) {
        return -1;
    }
    const struct entrada *e = bsearch(&clave, idx->entradas, idx->cantidad,
                                      sizeof idx->entradas[0], comparar);
    return e == NULL ? -1 : e->posicion;
}

bool leer_en(FILE *archivo, long posicion, struct alumno *a) {
    return fseek(archivo, posicion * (long)sizeof *a, SEEK_SET) == 0
           && fread(a, sizeof *a, 1, archivo) == 1;
}

int main(void) {
    struct alumno iniciales[] = {
        {5310, "Ana", true}, {5200, "Luis", true}, {5120, "Marta", true}, {5405, "Pedro", true},
    };
    FILE *datos = fopen("alumnos.dat", "w+b");
    if (datos == NULL || fwrite(iniciales, sizeof iniciales[0], 4, datos) != 4) {
        perror("alumnos.dat");
        return EXIT_FAILURE;
    }

    struct indice idx;
    if (!construir(datos, &idx)) {
        fprintf(stderr, "No se pudo construir el índice\n");
        fclose(datos);
        return EXIT_FAILURE;
    }

    int consultas[] = {5120, 5405, 5300};
    for (int i = 0; i < 3; i++) {
        struct alumno a;
        long posicion = buscar(&idx, consultas[i]);
        if (posicion >= 0 && leer_en(datos, posicion, &a)) {
            printf("%d: %s (posición %ld)\n", a.legajo, a.nombre, posicion);
        } else {
            printf("%d: no está\n", consultas[i]);
        }
    }

    free(idx.entradas);
    fclose(datos);
    return EXIT_SUCCESS;
}
```

Salida:

```text
5120: Marta (posición 2)
5405: Pedro (posición 3)
5300: no está
```

La búsqueda del 5300 ni siquiera toca el disco: el índice alcanza para saber que no está.

> Llamar a `realloc` en cada registro mantiene corto el ejemplo. Con muchos registros conviene duplicar la capacidad, como viste en `memoria-dinamica`, o calcular la cantidad con `fseek` al final y `ftell`.

## Cuánto se gana

Con un millón de alumnos:

| Método | Lecturas del archivo de datos |
| --- | --- |
| Recorrer el archivo | hasta 1 000 000 |
| Búsqueda binaria en el archivo, si está ordenado | unas 20 |
| Índice en memoria | **1** |

La búsqueda en el índice es `O(log n)`, unas 20 comparaciones, pero ocurre en la memoria. El disco se usa una sola vez.

A cambio se paga con memoria para la tabla, con una recorrida inicial para construirla y con trabajo extra en cada alta y cada baja.

## Mantener el índice al día

El índice y los datos cuentan la misma historia dos veces. Si uno cambia y el otro no, el programa da respuestas equivocadas.

**Alta.** El registro se agrega **al final** del archivo de datos: no hay que mover nada. Después se inserta la entrada en su lugar dentro del índice, desplazando las mayores, como en el ordenamiento por inserción.

```c
/* agrega a al archivo y al índice; false si el legajo ya existe o hay un error */
bool agregar(FILE *datos, struct indice *idx, const struct alumno *a) {
    if (buscar(idx, a->legajo) >= 0) {
        return false;
    }
    struct entrada *mas = realloc(idx->entradas, (idx->cantidad + 1) * sizeof *mas);
    if (mas == NULL) {
        return false;
    }
    idx->entradas = mas;

    if (fseek(datos, 0, SEEK_END) != 0) {
        return false;
    }
    long posicion = ftell(datos) / (long)sizeof *a;
    if (posicion < 0 || fwrite(a, sizeof *a, 1, datos) != 1) {
        return false;
    }

    size_t i = idx->cantidad;
    while (i > 0 && idx->entradas[i - 1].legajo > a->legajo) {
        idx->entradas[i] = idx->entradas[i - 1];
        i--;
    }
    idx->entradas[i] = (struct entrada){a->legajo, posicion};
    idx->cantidad++;
    return true;
}
```

El orden de los pasos está pensado: primero se comprueba y se consigue la memoria, después se escribe en el archivo y **al final** se cambia el índice. Si algo falla en el camino, el índice sigue describiendo lo que hay en el archivo.

**Baja.** Se marca el registro como inactivo (baja lógica) y se quita su entrada del índice. La posición de los demás no cambia, así que sus entradas siguen siendo correctas.

**Modificación.** Si no cambia la clave, el índice no se toca: se busca la posición y se escribe en el lugar. Si cambia la clave, es una baja y un alta en el índice.

## El índice también es un archivo

Reconstruir el índice cada vez que arranca el programa obliga a leer todos los datos. Se puede guardar la tabla en su propio archivo al terminar y cargarla con un solo `fread` al empezar.

El riesgo es que el programa se interrumpa después de modificar los datos y antes de guardar el índice. La regla que lo resuelve es simple: **los datos mandan**. El índice se puede reconstruir siempre a partir de los datos, pero no al revés. Ante cualquier duda (el archivo del índice falta, tiene un tamaño extraño o su cantidad no coincide), se reconstruye.

Un mismo archivo puede tener varios índices, uno por cada forma de buscar: por legajo, por apellido, por fecha de ingreso. Los datos están una sola vez y cada índice aporta un orden distinto.

> Las bases de datos trabajan con esta misma idea. Cuando el índice es demasiado grande para la memoria, lo organizan en el disco como un árbol, pariente de los que viste en `arboles-binarios`.

## Errores comunes

- **Guardar la posición y mover los registros después.** Todas las entradas quedan mal. Por eso las altas van al final y las bajas son lógicas.
- **No contar los registros inactivos al construir.** Las posiciones quedan corridas.
- **Actualizar el índice antes de escribir los datos.** Si la escritura falla, el índice señala un registro que no existe.
- **Confundir posición con byte.** `fseek` recibe bytes: hay que multiplicar por el tamaño del registro.
- **Usar `bsearch` con el índice desordenado.** Puede no encontrar claves que están.
- **Tratar el índice como la fuente de verdad.** Si no coincide con los datos, se reconstruye el índice.

## Resumen

- Con registros de tamaño fijo, `fseek` permite leer cualquier posición sin recorrer las anteriores.
- Un **índice** es una tabla ordenada de pares clave y posición, pequeña y en memoria.
- Buscar es una búsqueda binaria en el índice más **una** lectura del archivo de datos.
- Las altas van al final del archivo; las bajas son lógicas; el índice se actualiza después de los datos.
- El índice se puede guardar en disco, y siempre se puede reconstruir desde los datos.
- Un archivo puede tener varios índices, uno por cada clave de búsqueda.

## Ejercicios prácticos

### Ejercicio 1: arma el índice a mano

El archivo contiene, en este orden: `40`, `10`, `30` (inactivo), `20`. Escribe el índice. ¿Cómo queda después de agregar el `15`?

<details><summary>Ver solución</summary>

Al construirlo:

| clave | posición |
| --- | --- |
| 10 | 1 |
| 20 | 3 |
| 40 | 0 |

El 30 no aparece, pero ocupa la posición 2. Por eso el 20 está en la 3.

El 15 se escribe al final, en la posición 4, y su entrada se inserta entre el 10 y el 20: `(10, 1) (15, 4) (20, 3) (40, 0)`.

</details>

### Ejercicio 2: listado ordenado

Usando el índice, muestra los alumnos ordenados por legajo **sin ordenar el archivo de datos**. ¿Cuántas lecturas hace?

<details><summary>Ver solución</summary>

```c
void listar(FILE *datos, const struct indice *idx) {
    struct alumno a;
    for (size_t i = 0; i < idx->cantidad; i++) {
        if (leer_en(datos, idx->entradas[i].posicion, &a)) {
            printf("%d %s\n", a.legajo, a.nombre);
        }
    }
}
```

Hace una lectura por alumno activo. El recorrido sigue el orden del índice y salta de un lugar a otro del archivo. Con los datos de la lección muestra 5120 Marta, 5200 Luis, 5310 Ana y 5405 Pedro.

</details>

### Ejercicio 3: quitar una entrada

Escribe `bool quitar(struct indice *idx, int legajo)`, que elimina una entrada del índice conservando el orden. Pruébala con las entradas `{10, 1}, {20, 3}, {40, 0}` y quita el 20.

<details><summary>Ver solución</summary>

```c
#include <stdio.h>

struct entrada {
    int legajo;
    long posicion;
};

struct indice {
    struct entrada *entradas;
    size_t cantidad;
};

bool quitar(struct indice *idx, int legajo) {
    size_t i = 0;
    while (i < idx->cantidad && idx->entradas[i].legajo != legajo) {
        i++;
    }
    if (i == idx->cantidad) {
        return false;
    }
    for (; i + 1 < idx->cantidad; i++) {
        idx->entradas[i] = idx->entradas[i + 1];
    }
    idx->cantidad--;
    return true;
}

int main(void) {
    struct entrada tabla[] = {{10, 1}, {20, 3}, {40, 0}};
    struct indice idx = {tabla, 3};

    printf("%s\n", quitar(&idx, 20) ? "quitada" : "no estaba");
    for (size_t i = 0; i < idx.cantidad; i++) {
        printf("%d -> %ld\n", idx.entradas[i].legajo, idx.entradas[i].posicion);
    }
    return 0;
}
```

Salida:

```text
quitada
10 -> 1
40 -> 0
```

La posición del 40 no cambia: el archivo de datos no se movió.

</details>

### Ejercicio 4: compactar

Después de muchas bajas lógicas, el archivo está lleno de registros inactivos. Describe los pasos para generar un archivo sin ellos. ¿Qué pasa con el índice?

<details><summary>Ver solución</summary>

1. Recorrer los datos y copiar a un archivo nuevo solo los registros activos.
2. Cerrar el archivo nuevo y comprobar que no hubo errores.
3. Reemplazar el archivo viejo, guardando un respaldo, como en `actualizacion-de-archivos-maestros`.
4. **Reconstruir el índice** desde el archivo nuevo.

El paso 4 es obligatorio: al quitar registros, los que estaban detrás cambiaron de posición y las entradas anteriores ya no sirven.

</details>
