---
title: 'Actualización de Archivos Maestros'
course: 'c'
slug: 'actualizacion-de-archivos-maestros'
description: 'Actualiza un archivo maestro con un archivo de novedades: altas, bajas y modificaciones, novedades inválidas, reemplazo seguro del archivo y modificación en el lugar.'
order: 46
lang: 'es'
published: true
---

Un banco no reescribe a mano la lista de sus cuentas. Durante el día junta los movimientos en un archivo y, al cerrar, un programa los aplica todos juntos sobre el archivo de cuentas.

Ese proceso se llama **actualización de un archivo maestro**. Une casi todo lo que viste en las últimas lecciones de algoritmia: el apareo decide qué novedad corresponde a cada registro, y el corte de control agrupa las novedades de una misma clave.

## Objetivos

- Distinguir un archivo **maestro** de un archivo de **novedades**.
- Aplicar altas, bajas y modificaciones con un apareo.
- Detectar e informar las novedades inválidas.
- Aplicar varias novedades al mismo registro.
- Reemplazar el maestro sin arriesgar los datos.
- Modificar un registro en el lugar con `fseek`.

**Requisitos previos:** `procesamiento-secuencial-de-archivos`, `apareo-y-mezcla` y `archivos` (`fseek`).

## Maestro y novedades

- El archivo **maestro** guarda el estado actual: un registro por cada cuenta, producto o alumno, con una clave que no se repite.
- El archivo de **novedades** (o de transacciones) guarda lo que pasó desde la última actualización. Una clave puede aparecer varias veces, o ninguna.

Cada novedad es de uno de estos tipos:

| Código | Novedad | La clave en el maestro | Si no se cumple |
| --- | --- | --- | --- |
| `A` | **Alta**: agregar un registro | no debe existir | error: alta duplicada |
| `B` | **Baja**: quitar un registro | debe existir | error: baja inexistente |
| `M` | **Modificación**: cambiar datos | debe existir | error: modificación inexistente |

Los dos archivos están ordenados por la clave. Las novedades de una misma clave aparecen en el orden en que ocurrieron.

## La estrategia: escribir un maestro nuevo

En un archivo secuencial no se puede insertar un registro en el medio ni quitar uno. Por eso, la actualización **no modifica** el maestro: lee el viejo y las novedades, y escribe un maestro **nuevo**.

Tomemos este ejemplo:

| Maestro | Novedades |
| --- | --- |
| 10 Yerba, 40 | 10 M −5 |
| 20 Azúcar, 25 | 15 A Té, 30 |
| 30 Café, 12 | 15 M +10 |
| 40 Harina, 60 | 30 B |
| | 50 M +1 |

La idea central es preguntar, para **cada clave**, cuál es el registro que tiene que quedar al final:

```text
leer m del maestro, leer v de las novedades
mientras queden maestros o novedades
    clave ← la menor entre la de m y la de v
    si m tiene esa clave
        actual ← m, existe ← verdadero, leer otro m
    si no
        existe ← falso
    mientras queden novedades y v.clave = clave
        aplicar v sobre actual y existe
        leer otra v
    si existe
        escribir actual en el maestro nuevo
```

La variable `existe` dice si el registro está presente **en este momento**. Una baja la pone en falso y un alta en verdadero. Al agotar las novedades de esa clave, el registro se escribe solo si existe.

Con este esquema, los casos difíciles se resuelven solos. Una clave con alta y después modificación, como la 15, funciona. Una clave con baja y después alta, también.

Prueba de escritorio:

| `clave` | ¿En el maestro? | Novedades | Resultado |
| --- | --- | --- | --- |
| 10 | sí | M −5 | se escribe Yerba, 35 |
| 15 | no | A Té 30, M +10 | se escribe Té, 40 |
| 20 | sí | ninguna | se escribe Azúcar, 25 |
| 30 | sí | B | no se escribe |
| 40 | sí | ninguna | se escribe Harina, 60 |
| 50 | no | M +1 | error, no se escribe |

## El programa

Cuando un archivo termina, usamos la **clave alta** de `apareo-y-mezcla`: la función de lectura pone `INT_MAX` en el código. Así, la menor de las dos claves siempre es válida, y el proceso termina cuando las dos son altas.

```c
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

enum { CLAVE_ALTA = INT_MAX };

struct producto {
    int codigo;
    char nombre[16];
    int stock;
};

struct novedad {
    int codigo;
    char tipo;          /* 'A' alta, 'B' baja, 'M' modificación */
    char nombre[16];    /* solo en las altas */
    int cantidad;       /* stock inicial en el alta, variación en la modificación */
};

void leer_producto(FILE *archivo, struct producto *p) {
    if (fread(p, sizeof *p, 1, archivo) != 1) {
        p->codigo = CLAVE_ALTA;
    }
}

void leer_novedad(FILE *archivo, struct novedad *v) {
    if (fread(v, sizeof *v, 1, archivo) != 1) {
        v->codigo = CLAVE_ALTA;
    }
}

/* aplica una novedad al registro actual; *existe dice si el registro está presente */
void aplicar(const struct novedad *v, struct producto *actual, bool *existe) {
    if (v->tipo == 'A' && !*existe) {
        actual->codigo = v->codigo;
        snprintf(actual->nombre, sizeof actual->nombre, "%s", v->nombre);
        actual->stock = v->cantidad;
        *existe = true;
    } else if (v->tipo == 'B' && *existe) {
        *existe = false;
    } else if (v->tipo == 'M' && *existe) {
        actual->stock += v->cantidad;
    } else {
        printf("Novedad inválida: %c %d\n", v->tipo, v->codigo);
    }
}

bool actualizar(FILE *maestro, FILE *novedades, FILE *nuevo) {
    struct producto m;
    struct novedad v;
    leer_producto(maestro, &m);
    leer_novedad(novedades, &v);

    while (m.codigo != CLAVE_ALTA || v.codigo != CLAVE_ALTA) {
        int clave = m.codigo < v.codigo ? m.codigo : v.codigo;
        struct producto actual = {0};
        bool existe = false;

        if (m.codigo == clave) {
            actual = m;
            existe = true;
            leer_producto(maestro, &m);
        }
        while (v.codigo == clave) {
            aplicar(&v, &actual, &existe);
            leer_novedad(novedades, &v);
        }
        if (existe && fwrite(&actual, sizeof actual, 1, nuevo) != 1) {
            return false;
        }
    }
    return !ferror(maestro) && !ferror(novedades);
}

bool crear(const char *ruta, const void *datos, size_t tamanio, size_t n) {
    FILE *archivo = fopen(ruta, "wb");
    if (archivo == NULL) {
        perror(ruta);
        return false;
    }
    bool ok = fwrite(datos, tamanio, n, archivo) == n;
    return fclose(archivo) == 0 && ok;
}

int main(void) {
    struct producto productos[] = {
        {10, "Yerba", 40}, {20, "Azucar", 25}, {30, "Cafe", 12}, {40, "Harina", 60},
    };
    struct novedad cambios[] = {
        {10, 'M', "", -5}, {15, 'A', "Te", 30}, {15, 'M', "", 10},
        {30, 'B', "", 0}, {50, 'M', "", 1},
    };
    if (!crear("productos.dat", productos, sizeof productos[0], 4)
        || !crear("novedades.dat", cambios, sizeof cambios[0], 5)) {
        return EXIT_FAILURE;
    }

    bool ok = false;
    FILE *maestro = fopen("productos.dat", "rb");
    FILE *novedades = fopen("novedades.dat", "rb");
    FILE *nuevo = fopen("productos.nuevo", "w+b");
    if (maestro != NULL && novedades != NULL && nuevo != NULL) {
        ok = actualizar(maestro, novedades, nuevo);
        rewind(nuevo);
        struct producto p;
        while (ok && fread(&p, sizeof p, 1, nuevo) == 1) {
            printf("%d %-8s %3d\n", p.codigo, p.nombre, p.stock);
        }
    }

    if (maestro != NULL) { fclose(maestro); }
    if (novedades != NULL) { fclose(novedades); }
    if (nuevo != NULL && fclose(nuevo) == EOF) { ok = false; }
    if (!ok) {
        fprintf(stderr, "No se pudo actualizar\n");
        return EXIT_FAILURE;
    }
    return EXIT_SUCCESS;
}
```

Salida:

```text
Novedad inválida: M 50
10 Yerba     35
15 Te        40
20 Azucar    25
40 Harina    60
```

Las novedades inválidas **se informan y no detienen el proceso**. En un sistema real irían a un archivo de errores, para que una persona las revise. Lo que no se puede hacer es ignorarlas en silencio.

## Reemplazar el maestro sin perder datos

Cuando el maestro nuevo está completo, tiene que ocupar el lugar del viejo. El orden de los pasos importa:

1. Escribir **todo** en `productos.nuevo`.
2. Cerrarlo y comprobar que `fclose` no informó un error.
3. Recién entonces, reemplazar el archivo viejo.

```c
/* deja ruta_nueva en el lugar de ruta; la versión anterior queda en respaldo */
bool reemplazar(const char *ruta, const char *ruta_nueva, const char *respaldo) {
    remove(respaldo);                        /* puede no existir: no es un error */
    if (rename(ruta, respaldo) != 0) {
        perror(ruta);
        return false;
    }
    if (rename(ruta_nueva, ruta) != 0) {
        perror(ruta_nueva);
        rename(respaldo, ruta);              /* se vuelve a la situación inicial */
        return false;
    }
    return true;
}
```

Si la luz se corta durante el paso 1, el maestro original está intacto y basta con ejecutar el programa otra vez. En cambio, si escribieras directamente sobre `productos.dat`, un corte dejaría el archivo a medias.

Guardar el respaldo y las novedades tiene otra ventaja: si se descubre un error, el proceso se puede repetir desde el punto de partida.

> **Portabilidad:** `rename` y `remove` son funciones estándar de `<stdio.h>`. Que `rename` pise un archivo existente depende del sistema: Linux y macOS lo permiten, Windows no. Por eso conviene mover antes el archivo viejo.

## Modificar en el lugar

Copiar todo el maestro para cambiar un solo registro es un desperdicio. Si los registros tienen **tamaño fijo** y la modificación no agrega ni quita ninguno, se puede escribir encima.

```c
#include <stdio.h>
#include <stdlib.h>

struct producto {
    int codigo;
    char nombre[16];
    int stock;
};

/* suma variacion al stock del registro en esa posición */
bool cambiar_stock(FILE *archivo, long posicion, int variacion) {
    struct producto p;
    long lugar = posicion * (long)sizeof p;

    if (fseek(archivo, lugar, SEEK_SET) != 0 || fread(&p, sizeof p, 1, archivo) != 1) {
        return false;
    }
    p.stock += variacion;
    /* la lectura avanzó: hay que volver al comienzo del registro */
    return fseek(archivo, lugar, SEEK_SET) == 0
           && fwrite(&p, sizeof p, 1, archivo) == 1;
}

int main(void) {
    struct producto datos[] = {{10, "Yerba", 40}, {20, "Azucar", 25}, {30, "Cafe", 12}};
    FILE *archivo = fopen("productos.dat", "w+b");
    if (archivo == NULL) {
        perror("productos.dat");
        return EXIT_FAILURE;
    }

    bool ok = fwrite(datos, sizeof datos[0], 3, archivo) == 3 && cambiar_stock(archivo, 1, -5);
    rewind(archivo);
    struct producto p;
    while (ok && fread(&p, sizeof p, 1, archivo) == 1) {
        printf("%d %-8s %3d\n", p.codigo, p.nombre, p.stock);
    }

    if (fclose(archivo) == EOF || !ok) {
        fprintf(stderr, "No se pudo modificar\n");
        return EXIT_FAILURE;
    }
    return EXIT_SUCCESS;
}
```

Salida:

```text
10 Yerba     40
20 Azucar    20
30 Cafe      12
```

El segundo `fseek` es indispensable. Después de leer, la posición quedó en el registro **siguiente**, y sin volver atrás se pisaría el que no corresponde. Además, C exige una llamada a `fseek` o `rewind` al pasar de leer a escribir en el mismo archivo, o al revés.

Para abrir un maestro que ya existe y modificarlo, se usa el modo `"r+b"`. Con `"w+b"`, como en este ejemplo, se crea de cero.

### Baja lógica

En el lugar tampoco se puede quitar un registro, pero sí **marcarlo**. Un campo `bool activo` permite dar de baja sin mover nada: es una **baja lógica**. Los programas que leen el archivo saltean los registros inactivos, y cada tanto se genera un archivo nuevo sin ellos (**baja física**).

## ¿Cuál conviene?

| | Maestro nuevo | En el lugar |
| --- | --- | --- |
| Altas y bajas | sí | solo al final o con marcas |
| Costo | `O(n + m)`, lee todo el maestro | un registro por cambio, si se conoce su posición |
| Si se interrumpe | el original queda intacto | puede quedar modificado a medias |
| Conviene con | muchas novedades juntas | pocos cambios, uno por vez |

¿Y cómo se conoce la posición de un registro a partir de su clave, sin recorrer el archivo? Es el tema de `archivos-indexados`.

## Errores comunes

- **Aplicar una sola novedad por clave.** Las siguientes se pierden o se informan como inválidas.
- **Procesar novedades sin ordenar.** El apareo las da por inexistentes.
- **Escribir directamente sobre el maestro.** Una interrupción destruye los datos.
- **Reemplazar antes de comprobar `fclose`.** El archivo nuevo puede estar incompleto.
- **Olvidar el segundo `fseek`** al modificar en el lugar. Se pisa el registro siguiente.
- **Ignorar las novedades inválidas.** Alguien tiene que enterarse.

## Resumen

- El **maestro** guarda el estado y las **novedades** guardan los cambios: altas, bajas y modificaciones.
- La actualización es un apareo por clave con un corte de control sobre las novedades.
- La variable `existe` resume si el registro tiene que quedar en el maestro nuevo.
- Primero se escribe el archivo nuevo completo y después se reemplaza el viejo, con respaldo.
- Con registros de tamaño fijo, una modificación se puede hacer en el lugar: `fseek`, leer, `fseek`, escribir.
- Una **baja lógica** marca el registro; una **baja física** lo quita.

## Ejercicios prácticos

### Ejercicio 1: haz la prueba de escritorio

Maestro: `{5, 10}`, `{8, 20}` (código y stock). Novedades, en este orden: `5 B`, `5 A 3`, `7 B`, `8 A 1`, `8 M -4`. ¿Qué contiene el maestro nuevo? ¿Qué novedades son inválidas?

<details><summary>Ver solución</summary>

| `clave` | Al empezar | Novedades | Al terminar |
| --- | --- | --- | --- |
| 5 | existe, 10 | baja, alta con 3 | existe, 3 |
| 7 | no existe | baja: **inválida** | no existe |
| 8 | existe, 20 | alta: **inválida**, modificación −4 | existe, 16 |

El maestro nuevo tiene `{5, 3}` y `{8, 16}`.

</details>

### Ejercicio 2: que el stock no quede negativo

Cambia `aplicar` para que una modificación que dejaría el stock por debajo de 0 se rechace y se informe, sin tocar el registro.

<details><summary>Ver solución</summary>

Basta con agregar la condición a la rama de la modificación:

```c
} else if (v->tipo == 'M' && *existe && actual->stock + v->cantidad >= 0) {
    actual->stock += v->cantidad;
} else {
    printf("Novedad inválida: %c %d\n", v->tipo, v->codigo);
}
```

La novedad que no la cumple cae en el último `else`. Un programa más claro daría un mensaje distinto para cada motivo.

</details>

### Ejercicio 3: contar los resultados

Sin ejecutar el programa: un maestro tiene 100 registros, y las novedades son 12 altas, 5 bajas y 30 modificaciones, todas válidas. ¿Cuántos registros tiene el maestro nuevo? ¿Cuántos registros se leen en total?

<details><summary>Ver solución</summary>

Tiene 100 + 12 − 5 = **107** registros. Las modificaciones no cambian la cantidad.

Se leen 100 del maestro y 47 novedades: **147** registros, cada uno una vez. Comparar la cantidad obtenida con la esperada es un control sencillo que muchos sistemas hacen al terminar.

</details>

### Ejercicio 4: baja lógica

Escribe `bool dar_de_baja(FILE *archivo, int codigo)`, que busca el registro recorriendo el archivo, lo marca como inactivo y devuelve si lo encontró. Un registro ya inactivo no cuenta.

<details><summary>Ver solución</summary>

```c
#include <stdio.h>
#include <stdlib.h>

struct producto {
    int codigo;
    int stock;
    bool activo;
};

bool dar_de_baja(FILE *archivo, int codigo) {
    struct producto p;
    rewind(archivo);
    while (fread(&p, sizeof p, 1, archivo) == 1) {
        if (p.codigo == codigo && p.activo) {
            p.activo = false;
            /* retroceder un registro desde la posición actual */
            return fseek(archivo, -(long)sizeof p, SEEK_CUR) == 0
                   && fwrite(&p, sizeof p, 1, archivo) == 1;
        }
    }
    return false;
}

int main(void) {
    struct producto datos[] = {{10, 40, true}, {20, 25, true}, {30, 12, true}};
    FILE *archivo = fopen("stock.dat", "w+b");
    if (archivo == NULL || fwrite(datos, sizeof datos[0], 3, archivo) != 3) {
        perror("stock.dat");
        return EXIT_FAILURE;
    }

    printf("Baja 20: %s\n", dar_de_baja(archivo, 20) ? "si" : "no");
    printf("Baja 20: %s\n", dar_de_baja(archivo, 20) ? "si" : "no");

    struct producto p;
    rewind(archivo);
    while (fread(&p, sizeof p, 1, archivo) == 1) {
        if (p.activo) {
            printf("%d: %d\n", p.codigo, p.stock);
        }
    }
    fclose(archivo);
    return EXIT_SUCCESS;
}
```

Salida:

```text
Baja 20: si
Baja 20: no
10: 40
30: 12
```

La segunda baja no encuentra un registro activo. El producto 20 sigue ocupando su lugar en el archivo, pero ya no se muestra.

</details>
